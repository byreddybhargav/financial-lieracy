import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";

import { db } from "../database/db.js";
import { categories } from "../data/categories.js";
import { requireAuth } from "../middleware/requireAuth.js";

const nameSchema = z.string()
  .trim()
  .min(2)
  .max(50)
  .regex(/^[\p{L}\p{M} .-]+$/u)
  .refine((name) => /\p{L}/u.test(name));

const signupSchema = z.object({
  name: nameSchema,
  email: z.string().trim().toLowerCase().email().max(254),
  password: z.string().min(10).max(128),
  monthlyIncomePaise: z.number().int().min(0).max(1_000_000_000_000)
});

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  password: z.string().min(1).max(128)
});

function createToken(userId, jwtSecret) {
  return jwt.sign({ sub: String(userId) }, jwtSecret, { algorithm: "HS256", expiresIn: "2h" });
}

function publicUser(user) {
  return { id: user.id, name: user.name ?? null, email: user.email, monthlyIncomePaise: user.monthly_income_paise };
}

export function createAuthRouter(jwtSecret) {
  const router = Router();

  router.get("/me", requireAuth(jwtSecret), (request, response) => {
    const user = db.prepare(
      "SELECT id, name, email, monthly_income_paise FROM users WHERE id = ?"
    ).get(request.user.id);
    return response.json({ user: publicUser(user) });
  });

  router.put("/me", requireAuth(jwtSecret), (request, response) => {
    const result = z.object({ name: nameSchema }).safeParse(request.body);
    if (!result.success) {
      return response.status(400).json({ error: "Name must be 2 to 50 characters and contain only letters, spaces, dots, or hyphens." });
    }

    db.prepare("UPDATE users SET name = ? WHERE id = ?").run(result.data.name, request.user.id);
    const user = db.prepare(
      "SELECT id, name, email, monthly_income_paise FROM users WHERE id = ?"
    ).get(request.user.id);
    return response.json({ user: publicUser(user) });
  });

  router.post("/signup", (request, response) => {
    const result = signupSchema.safeParse(request.body);
    if (!result.success) {
      return response.status(400).json({ error: "Enter a valid name, email, password (at least 10 characters), and monthly income in paise." });
    }

    const { name, email, password, monthlyIncomePaise } = result.data;
    const passwordHash = bcrypt.hashSync(password, 12);
    const month = new Date().toISOString().slice(0, 7);

    try {
      // Create the account and its starter budgets as one database operation.
      const createAccount = db.transaction(() => {
        const inserted = db.prepare(
          "INSERT INTO users (name, email, password_hash, monthly_income_paise) VALUES (?, ?, ?, ?)"
        ).run(name, email, passwordHash, monthlyIncomePaise);
        const userId = Number(inserted.lastInsertRowid);
        const insertBudget = db.prepare(
          "INSERT INTO budgets (user_id, month, category, limit_paise) VALUES (?, ?, ?, ?)"
        );

        for (const category of categories) {
          insertBudget.run(userId, month, category.name, category.limitPaise);
        }

        return db.prepare("SELECT id, name, email, monthly_income_paise FROM users WHERE id = ?").get(userId);
      });

      const user = createAccount();
      return response.status(201).json({ user: publicUser(user), token: createToken(user.id, jwtSecret) });
    } catch (error) {
      if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
        return response.status(409).json({ error: "An account with this email already exists." });
      }
      throw error;
    }
  });

  router.post("/login", (request, response) => {
    const result = loginSchema.safeParse(request.body);
    if (!result.success) return response.status(400).json({ error: "Enter a valid email and password." });

    const user = db.prepare(
      "SELECT id, name, email, password_hash, monthly_income_paise FROM users WHERE email = ?"
    ).get(result.data.email);

    if (!user || !bcrypt.compareSync(result.data.password, user.password_hash)) {
      return response.status(401).json({ error: "Email or password is incorrect." });
    }

    return response.json({ user: publicUser(user), token: createToken(user.id, jwtSecret) });
  });

  return router;
}