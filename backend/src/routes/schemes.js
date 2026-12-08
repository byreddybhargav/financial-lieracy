import { Router } from "express";
import { z } from "zod";

import { db } from "../database/db.js";
import { schemes, schemeCategories } from "../data/schemes.js";

const querySchema = z.object({
  category: z.enum([...schemeCategories]).optional(),
  age: z.coerce.number().int().min(0).max(120).optional(),
  monthlyIncome: z.coerce.number().int().min(0).max(1_000_000_000_000).optional(),
  gender: z.string().trim().max(80).optional(),
  occupation: z.string().trim().max(80).optional(),
  search: z.string().trim().max(80).optional()
});

function normaliseText(value) {
  return String(value || "").trim().toLowerCase();
}

function searchableText(value) {
  if (Array.isArray(value)) return value.map(searchableText).join(" ");
  if (value && typeof value === "object") return Object.values(value).map(searchableText).join(" ");
  return String(value || "");
}

function getSavedSchemeIds(userId) {
  return new Set(
    db.prepare("SELECT scheme_id AS schemeId FROM saved_schemes WHERE user_id = ?")
      .all(userId)
      .map((row) => row.schemeId)
  );
}

function checkIncomeLimit(cap, monthlyIncome) {
  if (!cap || typeof cap !== "string") return true;

  const cleanedValue = cap.replace(/[^\d.]/g, "");
  if (!cleanedValue) return true;

  const numericValue = Number(cleanedValue);
  if (!Number.isFinite(numericValue)) return true;
  return monthlyIncome <= numericValue;
}

function matchesFilters(scheme, filters) {
  const searchValue = normaliseText(filters.search);
  if (searchValue) {
    const searchText = [
      searchableText(scheme.name),
      searchableText(scheme.shortDescription),
      scheme.category,
      searchableText(scheme.benefits),
      searchableText(scheme.documentsRequired)
    ].join(" ").toLowerCase();

    if (!searchText.includes(searchValue)) {
      return false;
    }
  }

  if (filters.category && scheme.category !== filters.category) {
    return false;
  }

  if (typeof filters.age === "number") {
    const minAge = scheme.eligibility?.minAge ?? 0;
    const maxAge = scheme.eligibility?.maxAge ?? Number.POSITIVE_INFINITY;

    if (filters.age < minAge || filters.age > maxAge) {
      return false;
    }
  }

  if (typeof filters.monthlyIncome === "number") {
    if (!checkIncomeLimit(scheme.eligibility?.maxIncome, filters.monthlyIncome)) {
      return false;
    }
  }

  if (filters.gender) {
    const targetGender = normaliseText(filters.gender);
    const schemeGender = normaliseText(scheme.eligibility?.gender);

    if (schemeGender !== "all" && !schemeGender.includes(targetGender)) {
      return false;
    }
  }

  if (filters.occupation) {
    const targetOccupation = normaliseText(filters.occupation);
    const occupationList = (scheme.eligibility?.occupation || []).map((item) => normaliseText(item));

    if (!occupationList.includes("all") && !occupationList.some((item) => item.includes(targetOccupation))) {
      return false;
    }
  }

  return true;
}

function scoreSchemeForUser(scheme, monthlyIncome) {
  let score = 0;

  if (scheme.category === "Savings") score += 1;
  if (scheme.category === "Insurance") score += 2;
  if (scheme.category === "Health") score += 2;
  if (scheme.category === "Pension") score += 2;
  if (scheme.category === "Loan") score += 1;

  if (monthlyIncome < 50000) {
    if (["pm-jan-dhan-yojana", "pm-jeevan-jyoti-bima-yojana", "pm-suraksha-bima-yojana", "pm-svanidhi"].includes(scheme.id)) {
      score += 5;
    }
  }

  if (monthlyIncome >= 50000 && monthlyIncome <= 200000) {
    if (["ppf", "nps", "ayushman-bharat-pm-jay", "sukanya-samriddhi-yojana"].includes(scheme.id)) {
      score += 4;
    }
  }

  if (monthlyIncome > 200000) {
    if (["ppf", "nps", "senior-citizens-savings-scheme"].includes(scheme.id)) {
      score += 4;
    }
  }

  const numericLimit = Number(String(scheme.eligibility?.maxIncome || "").replace(/[^\d.]/g, ""));
  if (Number.isFinite(numericLimit) && monthlyIncome <= numericLimit) {
    score += 3;
  }

  return score;
}

export function createSchemesRouter() {
  const router = Router();

  /**
   * Example request:
   * GET /api/schemes?category=Insurance&age=28&monthlyIncome=45000&search=health
   *
   * Example response:
   * {
   *   "schemes": [
   *     { "id": "pm-jeevan-jyoti-bima-yojana", "name": "PM Jeevan Jyoti Bima Yojana", "category": "Insurance" }
   *   ],
   *   "savedSchemeIds": ["pm-jeevan-jyoti-bima-yojana"]
   * }
   */
  router.get("/", (request, response) => {
    const result = querySchema.safeParse(request.query);
    if (!result.success) {
      return response.status(400).json({ error: "Check the filter values for category, age, income, gender or occupation." });
    }

    const filteredSchemes = schemes.filter((scheme) => matchesFilters(scheme, result.data));
    const savedSchemeIds = getSavedSchemeIds(request.user.id);

    return response.json({
      schemes: filteredSchemes,
      savedSchemeIds: [...savedSchemeIds]
    });
  });

  /**
   * Example request:
   * GET /api/schemes/recommended
   *
   * Example response:
   * {
   *   "schemes": [
   *     { "id": "pm-jan-dhan-yojana", "name": "PM Jan Dhan Yojana" }
   *   ]
   * }
   */
  router.get("/recommended", (request, response) => {
    const user = db.prepare(
      "SELECT id, monthly_income_paise AS monthlyIncomePaise FROM users WHERE id = ?"
    ).get(request.user.id);

    if (!user) {
      return response.status(404).json({ error: "User not found." });
    }

    const monthlyIncome = user.monthlyIncomePaise / 100;
    const recommended = [...schemes]
      .sort((left, right) => scoreSchemeForUser(right, monthlyIncome) - scoreSchemeForUser(left, monthlyIncome))
      .slice(0, 3);

    return response.json({
      schemes: recommended,
      savedSchemeIds: [...getSavedSchemeIds(request.user.id)]
    });
  });

  /**
   * Example request:
   * GET /api/schemes/pm-jan-dhan-yojana
   *
   * Example response:
   * {
   *   "scheme": { "id": "pm-jan-dhan-yojana", "name": "PM Jan Dhan Yojana" },
   *   "saved": true
   * }
   */
  router.get("/:id", (request, response) => {
    const scheme = schemes.find((item) => item.id === request.params.id);
    if (!scheme) {
      return response.status(404).json({ error: "Scheme not found." });
    }

    return response.json({
      scheme,
      saved: getSavedSchemeIds(request.user.id).has(scheme.id)
    });
  });

  /**
   * Example request:
   * POST /api/schemes/pm-jan-dhan-yojana/save
   *
   * Example response:
   * {
   *   "saved": true,
   *   "schemeId": "pm-jan-dhan-yojana"
   * }
   */
  router.post("/:id/save", (request, response) => {
    const scheme = schemes.find((item) => item.id === request.params.id);
    if (!scheme) {
      return response.status(404).json({ error: "Scheme not found." });
    }

    try {
      db.prepare(`
        INSERT INTO saved_schemes (user_id, scheme_id)
        VALUES (?, ?)
        ON CONFLICT(user_id, scheme_id) DO NOTHING
      `).run(request.user.id, scheme.id);

      return response.status(201).json({ saved: true, schemeId: scheme.id });
    } catch (error) {
      console.error("Unable to save scheme:", error.message);
      return response.status(500).json({ error: "The scheme could not be saved right now." });
    }
  });

  /**
   * Example request:
   * DELETE /api/schemes/pm-jan-dhan-yojana/save
   *
   * Example response:
   * {
   *   "saved": false,
   *   "schemeId": "pm-jan-dhan-yojana"
   * }
   */
  router.delete("/:id/save", (request, response) => {
    const scheme = schemes.find((item) => item.id === request.params.id);
    if (!scheme) {
      return response.status(404).json({ error: "Scheme not found." });
    }

    const deleted = db.prepare(
      "DELETE FROM saved_schemes WHERE user_id = ? AND scheme_id = ?"
    ).run(request.user.id, scheme.id);

    return response.json({
      saved: false,
      schemeId: scheme.id,
      deleted: deleted.changes > 0
    });
  });

  return router;
}

export default createSchemesRouter;
