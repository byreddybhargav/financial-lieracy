import { Router } from "express";
import { z } from "zod";

import { db } from "../database/db.js";
import { categoryNames } from "../data/categories.js";

const monthSchema = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/);
const transactionSchema = z.object({
  type: z.enum(["income", "expense"]),
  category: z.enum(categoryNames),
  amountPaise: z.number().int().positive().max(1_000_000_000_000),
  note: z.string().trim().max(120).optional().default(""),
  transactionDate: z.string().refine((value) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const parsedDate = new Date(`${value}T00:00:00.000Z`);
    return Number.isFinite(parsedDate.getTime()) && parsedDate.toISOString().slice(0, 10) === value;
  })
});
const budgetSchema = z.object({
  month: monthSchema,
  limitPaise: z.number().int().nonnegative().max(1_000_000_000_000)
});
const goalDateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine((value) => {
  const parsedDate = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(parsedDate.getTime()) && parsedDate.toISOString().slice(0, 10) === value;
});
const goalSchema = z.object({
  name: z.string().trim().min(2).max(60),
  targetPaise: z.number().int().positive().max(1_000_000_000_000),
  targetDate: goalDateSchema.nullable().optional()
});
const contributionSchema = z.object({
  amountPaise: z.number().int().positive().max(1_000_000_000_000)
});

function monthRange(month) {
  const [year, monthNumber] = month.split("-").map(Number);
  const nextMonth = new Date(Date.UTC(year, monthNumber, 1)).toISOString().slice(0, 10);
  return { start: `${month}-01`, end: nextMonth };
}

function getUserGoals(userId) {
  return db.prepare(`
    SELECT goals.id, goals.name, goals.target_paise AS targetPaise,
      goals.target_date AS targetDate,
      COALESCE(SUM(contributions.amount_paise), 0) AS savedPaise
    FROM savings_goals AS goals
    LEFT JOIN goal_contributions AS contributions ON contributions.goal_id = goals.id
    WHERE goals.user_id = ?
    GROUP BY goals.id
    ORDER BY goals.created_at DESC, goals.id DESC
  `).all(userId);
}

function getSavingsTrend(userId, month) {
  const [year, monthNumber] = month.split("-").map(Number);
  const months = Array.from({ length: 6 }, (_value, index) => (
    new Date(Date.UTC(year, monthNumber - 6 + index, 1)).toISOString().slice(0, 7)
  ));
  const firstDay = `${months[0]}-01`;
  const endDate = monthRange(month).end;
  const earlier = db.prepare(`
    SELECT COALESCE(SUM(contributions.amount_paise), 0) AS amountPaise
    FROM goal_contributions AS contributions
    JOIN savings_goals AS goals ON goals.id = contributions.goal_id
    WHERE goals.user_id = ? AND contributions.saved_on < ?
  `).get(userId, firstDay).amountPaise;
  const monthlyTotals = db.prepare(`
    SELECT substr(contributions.saved_on, 1, 7) AS month,
      SUM(contributions.amount_paise) AS amountPaise
    FROM goal_contributions AS contributions
    JOIN savings_goals AS goals ON goals.id = contributions.goal_id
    WHERE goals.user_id = ? AND contributions.saved_on >= ? AND contributions.saved_on < ?
    GROUP BY substr(contributions.saved_on, 1, 7)
  `).all(userId, firstDay, endDate);
  const totalsByMonth = new Map(monthlyTotals.map((item) => [item.month, item.amountPaise]));
  let runningTotal = earlier;

  return months.map((monthKey) => {
    runningTotal += totalsByMonth.get(monthKey) || 0;
    return { month: monthKey, savedPaise: runningTotal };
  });
}

export const financeRouter = Router();

financeRouter.get("/dashboard", (request, response) => {
  const month = request.query.month || new Date().toISOString().slice(0, 7);
  if (!monthSchema.safeParse(month).success) {
    return response.status(400).json({ error: "Month must use YYYY-MM format." });
  }

  const range = monthRange(month);
  const user = db.prepare(
    "SELECT id, name, email, monthly_income_paise FROM users WHERE id = ?"
  ).get(request.user.id);
  const transactions = db.prepare(`
    SELECT id, type, category, amount_paise AS amountPaise, note,
      transaction_date AS transactionDate
    FROM transactions
    WHERE user_id = ? AND transaction_date >= ? AND transaction_date < ?
    ORDER BY transaction_date DESC, id DESC
  `).all(request.user.id, range.start, range.end);
  const budgets = db.prepare(`
    SELECT category, limit_paise AS limitPaise
    FROM budgets
    WHERE user_id = ? AND month = ?
    ORDER BY category
  `).all(request.user.id, month);
  const goals = getUserGoals(request.user.id);
  const savingsTrend = getSavingsTrend(request.user.id, month);

  return response.json({
    month,
    user: { id: user.id, name: user.name ?? null, email: user.email, monthlyIncomePaise: user.monthly_income_paise },
    transactions,
    budgets,
    goals,
    savingsTrend
  });
});

financeRouter.get("/goals", (request, response) => {
  return response.json({ goals: getUserGoals(request.user.id) });
});

financeRouter.post("/goals", (request, response) => {
  const result = goalSchema.safeParse(request.body);
  if (!result.success) {
    return response.status(400).json({ error: "Enter a goal name and a valid target amount and date." });
  }

  const { name, targetPaise, targetDate = null } = result.data;
  const inserted = db.prepare(`
    INSERT INTO savings_goals (user_id, name, target_paise, target_date)
    VALUES (?, ?, ?, ?)
  `).run(request.user.id, name, targetPaise, targetDate);

  return response.status(201).json({ goals: getUserGoals(request.user.id), goalId: Number(inserted.lastInsertRowid) });
});

financeRouter.post("/goals/:id/contributions", (request, response) => {
  const goalId = Number(request.params.id);
  if (!Number.isSafeInteger(goalId) || goalId < 1) {
    return response.status(400).json({ error: "Goal ID is invalid." });
  }

  const goal = db.prepare("SELECT id FROM savings_goals WHERE id = ? AND user_id = ?")
    .get(goalId, request.user.id);
  if (!goal) return response.status(404).json({ error: "Savings goal not found." });

  const result = contributionSchema.safeParse(request.body);
  if (!result.success) {
    return response.status(400).json({ error: "Enter a positive savings amount in paise." });
  }

  db.prepare("INSERT INTO goal_contributions (goal_id, amount_paise, saved_on) VALUES (?, ?, ?)")
    .run(goalId, result.data.amountPaise, new Date().toISOString().slice(0, 10));

  const updatedGoal = getUserGoals(request.user.id).find((item) => item.id === goalId);
  return response.status(201).json({ goal: updatedGoal });
});

financeRouter.post("/transactions", (request, response) => {
  const result = transactionSchema.safeParse(request.body);
  if (!result.success) {
    return response.status(400).json({ error: "Check the transaction amount, category, type, and date." });
  }

  const { type, category, amountPaise, note, transactionDate } = result.data;
  const inserted = db.prepare(`
    INSERT INTO transactions (user_id, type, category, amount_paise, note, transaction_date)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(request.user.id, type, category, amountPaise, note, transactionDate);
  const transaction = db.prepare(`
    SELECT id, type, category, amount_paise AS amountPaise, note,
      transaction_date AS transactionDate
    FROM transactions WHERE id = ? AND user_id = ?
  `).get(inserted.lastInsertRowid, request.user.id);

  return response.status(201).json({ transaction });
});

financeRouter.delete("/transactions/:id", (request, response) => {
  const transactionId = Number(request.params.id);
  if (!Number.isSafeInteger(transactionId) || transactionId < 1) {
    return response.status(400).json({ error: "Transaction ID is invalid." });
  }

  const result = db.prepare("DELETE FROM transactions WHERE id = ? AND user_id = ?")
    .run(transactionId, request.user.id);
  if (result.changes === 0) return response.status(404).json({ error: "Transaction not found." });

  return response.status(204).end();
});

financeRouter.put("/budgets/:category", (request, response) => {
  const { category } = request.params;
  if (!categoryNames.includes(category)) {
    return response.status(400).json({ error: "Choose a supported budget category." });
  }

  const result = budgetSchema.safeParse(request.body);
  if (!result.success) {
    return response.status(400).json({ error: "Enter a valid month and non-negative budget amount in paise." });
  }

  const { month, limitPaise } = result.data;
  db.prepare(`
    INSERT INTO budgets (user_id, month, category, limit_paise)
    VALUES (?, ?, ?, ?)
    ON CONFLICT (user_id, month, category)
    DO UPDATE SET limit_paise = excluded.limit_paise
  `).run(request.user.id, month, category, limitPaise);

  return response.json({ budget: { month, category, limitPaise } });
});