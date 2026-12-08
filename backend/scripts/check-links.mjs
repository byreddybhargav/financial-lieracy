import https from 'node:https';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { schemes } from '../src/data/schemes.js';

const TIMEOUT_MS = 15000;
const MAX_REDIRECTS = 5;
const DATA_FILE = fileURLToPath(new URL('../src/data/schemes.js', import.meta.url));

function makeHostVariants(officialLink) {
  const original = new URL(officialLink);
  const bareHost = original.hostname.replace(/^www\./i, '');
  const hosts = [...new Set([original.hostname, bareHost, `www.${bareHost}`])];

  return hosts.map((hostname) => {
    const variant = new URL(original);
    variant.protocol = 'https:';
    variant.hostname = hostname;
    return variant.toString();
  });
}

function requestHttps(url, redirects = 0) {
  return new Promise((resolve) => {
    const request = https.get(url, { timeout: TIMEOUT_MS }, (response) => {
      const location = response.headers.location;
      response.resume();

      if (response.statusCode >= 300 && response.statusCode < 400 && location) {
        if (redirects >= MAX_REDIRECTS) {
          resolve({ ok: false, statusCode: response.statusCode, error: 'Too many redirects' });
          return;
        }

        const redirectedUrl = new URL(location, url);
        if (redirectedUrl.protocol !== 'https:') {
          resolve({ ok: false, statusCode: response.statusCode, error: 'Redirected to a non-HTTPS URL' });
          return;
        }

        requestHttps(redirectedUrl.toString(), redirects + 1).then(resolve);
        return;
      }

      resolve({
        ok: response.statusCode >= 200 && response.statusCode < 300,
        statusCode: response.statusCode ?? 0,
        error: null
      });
    });

    request.setTimeout(TIMEOUT_MS, () => request.destroy(new Error('Request timed out')));
    request.on('error', (error) => {
      const message = error.code ? `${error.code}: ${error.message}` : error.message;
      resolve({ ok: false, statusCode: 0, error: message });
    });
  });
}

function replaceField(block, field, value) {
  const pattern = new RegExp(`^(\\s*)${field}:.*$`, 'm');
  const replacement = (_match, indent) => `${indent}${field}: ${JSON.stringify(value)},`;
  return block.replace(pattern, replacement);
}

function updateSchemeBlock(source, result, newline) {
  const escapedId = result.id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const blockPattern = new RegExp(
    `(^  \\{\\r?\\n    id: "${escapedId}",[\\s\\S]*?)(?=^  \\},?\\r?$)`,
    'm'
  );
  const match = source.match(blockPattern);
  if (!match) throw new Error(`Could not locate scheme record: ${result.id}`);

  let block = match[1];
  block = replaceField(block, 'officialLink', result.finalLink);
  block = replaceField(block, 'linkStatus', result.manualCheck ? 'needs manual check' : 'verified');
  block = replaceField(block, 'lastVerified', new Date().toISOString().slice(0, 10));

  if (result.manualCheck) {
    const manualCheckPattern = /^\s*needsManualCheck:.*(?:\r?\n|$)/m;
    if (manualCheckPattern.test(block)) {
      block = block.replace(manualCheckPattern, `    needsManualCheck: true,${newline}`);
    } else {
      block = block.replace(/^(\s*linkStatus:.*)$/m, `$1${newline}    needsManualCheck: true,`);
    }
  } else {
    block = block.replace(/^\s*needsManualCheck:.*(?:\r?\n|$)/m, '');
  }

  return source.replace(blockPattern, block);
}

const tests = await Promise.all(schemes.map(async (scheme) => {
  const variants = makeHostVariants(scheme.officialLink);
  const outcomes = await Promise.all(variants.map(async (url) => ({
    url,
    ...(await requestHttps(url))
  })));
  const passing = outcomes.find((outcome) => outcome.ok);
  const isManualPortalFallback = scheme.needsManualCheck === true &&
    new URL(scheme.officialLink).hostname.replace(/^www\./i, '') === 'india.gov.in';
  const fallback = new URL('https://www.india.gov.in/search/site');
  fallback.searchParams.set('search_api_fulltext', scheme.name);

  return {
    id: scheme.id,
    name: scheme.name,
    outcomes,
    finalLink: passing && !isManualPortalFallback ? passing.url : fallback.toString(),
    manualCheck: !passing || isManualPortalFallback
  };
}));

let source = await readFile(DATA_FILE, 'utf8');
const newline = source.includes('\r\n') ? '\r\n' : '\n';
for (const result of tests) {
  source = updateSchemeBlock(source, result, newline);
}
await writeFile(DATA_FILE, source, 'utf8');

for (const result of tests) {
  for (const outcome of result.outcomes) {
    const status = outcome.ok ? `status ${outcome.statusCode}` :
      outcome.error && /CERT|TLS|SSL/i.test(outcome.error) ? `SSL error: ${outcome.error}` :
        outcome.error ? `Request error: ${outcome.error}` : `status ${outcome.statusCode}`;
    console.log(`${result.name} | ${outcome.url} | ${outcome.ok ? 'OK' : 'FAILED'} | ${status}`);
  }
}

console.log('\nFINAL SUMMARY');
console.log('scheme | final link | status');
console.log('--- | --- | ---');
for (const result of tests) {
  console.log(`${result.name} | ${result.finalLink} | ${result.manualCheck ? 'NEEDS MANUAL CHECK' : 'OK'}`);
}

process.exit(tests.some((result) => result.manualCheck) ? 1 : 0);
