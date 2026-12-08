import assert from "node:assert/strict";
import { test } from "node:test";

import { formatCurrency, getNiceAxisMax } from "../src/money.js";

test("formats rupees with Indian grouping and no unnecessary decimals", () => {
  assert.equal(formatCurrency(0), "₹0");
  assert.equal(formatCurrency(500), "₹500");
  assert.equal(formatCurrency(1500), "₹1,500");
  assert.equal(formatCurrency(15000), "₹15,000");
  assert.equal(formatCurrency(125000), "₹1,25,000");
  assert.equal(formatCurrency(15000.5), "₹15,000.5");
  assert.equal(formatCurrency(15000.555), "₹15,000.56");
});

test("abbreviates large compact labels only when requested", () => {
  assert.equal(formatCurrency(100000, { compact: true }), "₹1L");
  assert.equal(formatCurrency(10000000, { compact: true }), "₹1Cr");
  assert.equal(formatCurrency(125000), "₹1,25,000");
});

test("rounds chart maxima to 1, 2, or 5 times a power of ten", () => {
  assert.equal(getNiceAxisMax(0), 1000);
  assert.equal(getNiceAxisMax(1200), 2000);
  assert.equal(getNiceAxisMax(2500), 5000);
  assert.equal(getNiceAxisMax(810000), 1_000_000);
});