import { schemes } from "../src/data/schemes.js";
import { translations } from "../../frontend/src/i18n.js";

const fields = [
  "name",
  "shortDescription",
  "benefits",
  "documentsRequired",
  "howToApply",
  "eligibility.genderText",
  "eligibility.incomeNote",
  "eligibility.occupationText"
];
const languages = ["hi", "kn"];
const sharedFields = {
  categories: ["All", "Savings", "Insurance", "Pension", "Loan", "Health"],
  genders: ["All", "Female", "Male", "Other"],
  statuses: ["Eligible", "May be eligible", "Not eligible"],
  occupations: [
    "All", "Salaried", "Self-employed", "Student", "Farmer", "Business owner", "Retired", "Street vendor",
    "Unorganized sector workers", "Informal workers", "Professionals", "Senior citizens", "Entrepreneurs",
    "Business owners", "Micro-entrepreneurs", "Small business owners", "Small vendors"
  ]
};
const missing = [];

function getField(scheme, path) {
  return path.split(".").reduce((value, part) => value?.[part], scheme);
}

function hasTranslation(value) {
  if (Array.isArray(value)) return value.length > 0 && value.every((item) => typeof item === "string" && item.trim());
  return typeof value === "string" ? Boolean(value.trim()) : false;
}

for (const scheme of schemes) {
  for (const language of languages) {
    for (const [field, key] of [["category", scheme.category], ["eligibility.gender", scheme.eligibility?.gender]]) {
      if (field === "eligibility.gender" && !["All", "Female", "Male", "Other"].includes(key)) continue;
      const dictionary = field === "category" ? "categories" : "genders";
      if (!translations[language][dictionary]?.[key]?.trim()) {
        missing.push(`${scheme.id} | ${field} (${key}) | ${language}`);
      }
    }
  }

  for (const field of fields) {
    const localized = getField(scheme, field);
    for (const language of languages) {
      if (!localized || !hasTranslation(localized[language])) {
        missing.push(`${scheme.id} | ${field} | ${language}`);
      }
    }
  }
}

for (const language of languages) {
  for (const [field, keys] of Object.entries(sharedFields)) {
    for (const key of keys) {
      if (!translations[language][field]?.[key]?.trim()) {
        missing.push(`shared | ${field}.${key} | ${language}`);
      }
    }
  }
}

if (missing.length) {
  console.log("Missing scheme translations:");
  for (const item of missing) console.log(`- ${item}`);
  console.log(`\n${missing.length} missing translation(s) across ${schemes.length} schemes.`);
  process.exitCode = 1;
} else {
  console.log(`All checked scheme fields have Hindi and Kannada translations (${schemes.length} schemes).`);
}