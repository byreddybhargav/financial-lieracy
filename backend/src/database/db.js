import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { createClient } from "@libsql/client";

const tursoUrl = process.env.TURSO_DATABASE_URL?.trim();
const tursoAuthToken = process.env.TURSO_AUTH_TOKEN?.trim();

function buildLocalUrl() {
  const configuredPath = process.env.DATABASE_PATH || "./data/financial-literacy.sqlite";
  if (configuredPath === ":memory:") {
    return "file::memory:?cache=shared";
  }
  const databasePath = resolve(configuredPath);
  mkdirSync(dirname(databasePath), { recursive: true });
  return `file:${databasePath}`;
}

export const client = createClient({
  url: tursoUrl || buildLocalUrl(),
  authToken: tursoUrl ? tursoAuthToken : undefined,
});

let initPromise = null;

export function ensureDbInitialized() {
  if (!initPromise) {
    initPromise = (async () => {
      await client.execute("PRAGMA foreign_keys = ON;");
      await client.batch(
        [
          `CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            email TEXT NOT NULL UNIQUE,
            password_hash TEXT NOT NULL,
            monthly_income_paise INTEGER NOT NULL DEFAULT 0 CHECK (monthly_income_paise >= 0),
            created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
          )`,
          `CREATE TABLE IF NOT EXISTS budgets (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            month TEXT NOT NULL,
            category TEXT NOT NULL,
            limit_paise INTEGER NOT NULL CHECK (limit_paise >= 0),
            UNIQUE (user_id, month, category)
          )`,
          `CREATE TABLE IF NOT EXISTS transactions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            type TEXT NOT NULL CHECK (type IN ('income', 'expense')),
            category TEXT NOT NULL,
            amount_paise INTEGER NOT NULL CHECK (amount_paise > 0),
            note TEXT NOT NULL DEFAULT '',
            transaction_date TEXT NOT NULL,
            created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
          )`,
          `CREATE TABLE IF NOT EXISTS savings_goals (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            name TEXT NOT NULL,
            target_paise INTEGER NOT NULL CHECK (target_paise > 0),
            target_date TEXT,
            created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
          )`,
          `CREATE TABLE IF NOT EXISTS goal_contributions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            goal_id INTEGER NOT NULL REFERENCES savings_goals(id) ON DELETE CASCADE,
            amount_paise INTEGER NOT NULL CHECK (amount_paise > 0),
            saved_on TEXT NOT NULL,
            created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
          )`,
          `CREATE TABLE IF NOT EXISTS saved_schemes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            scheme_id TEXT NOT NULL,
            saved_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
            UNIQUE (user_id, scheme_id)
          )`,
          `CREATE INDEX IF NOT EXISTS transactions_user_date_idx ON transactions(user_id, transaction_date)`,
          `CREATE INDEX IF NOT EXISTS budgets_user_month_idx ON budgets(user_id, month)`,
          `CREATE INDEX IF NOT EXISTS savings_goals_user_idx ON savings_goals(user_id)`,
          `CREATE INDEX IF NOT EXISTS goal_contributions_goal_date_idx ON goal_contributions(goal_id, saved_on)`,
          `CREATE INDEX IF NOT EXISTS saved_schemes_user_idx ON saved_schemes(user_id, scheme_id)`,
        ],
        "write"
      );

      const userColumns = await client.execute("PRAGMA table_info(users)");
      if (!userColumns.rows.some((column) => column.name === "name")) {
        await client.execute("ALTER TABLE users ADD COLUMN name TEXT");
      }
    })();
  }
  return initPromise;
}

export const db = {
  async exec(sql) {
    await ensureDbInitialized();
    return client.executeMultiple(sql);
  },
  prepare(sql) {
    return {
      async get(...args) {
        await ensureDbInitialized();
        const res = await client.execute({ sql, args });
        return res.rows[0];
      },
      async all(...args) {
        await ensureDbInitialized();
        const res = await client.execute({ sql, args });
        return res.rows;
      },
      async run(...args) {
        await ensureDbInitialized();
        const res = await client.execute({ sql, args });
        return {
          changes: res.rowsAffected,
          lastInsertRowid: res.lastInsertRowid !== undefined ? Number(res.lastInsertRowid) : undefined,
        };
      },
    };
  },
};