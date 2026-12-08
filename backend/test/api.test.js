import assert from "node:assert/strict";
import { after, test } from "node:test";

process.env.DATABASE_PATH = ":memory:";
process.env.JWT_SECRET = "test-secret-that-is-long-enough-for-this-test";

const { app } = await import("../src/app.js");
const { db } = await import("../src/database/db.js");
const server = app.listen(0, "127.0.0.1");
await new Promise((resolve) => server.once("listening", resolve));
const baseUrl = `http://127.0.0.1:${server.address().port}`;

after(() => new Promise((resolve) => server.close(resolve)));

async function request(path, { token, method = "GET", body } = {}) {
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body) headers["Content-Type"] = "application/json";

  const response = await fetch(`${baseUrl}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  });
  const data = response.status === 204 ? null : await response.json();
  return { response, data };
}

test("financial data is validated and isolated by account", async () => {
  const aliceSignup = await request("/api/auth/signup", {
    method: "POST",
    body: { name: "Alice Example", email: "alice@example.com", password: "a-secure-password", monthlyIncomePaise: 4200000 }
  });
  const bobSignup = await request("/api/auth/signup", {
    method: "POST",
    body: { name: "ಭಾರ್ಗವ್ ಕೆ", email: "bob@example.com", password: "another-secure-password", monthlyIncomePaise: 2500000 }
  });
  assert.equal(aliceSignup.response.status, 201);
  assert.equal(bobSignup.response.status, 201);
  assert.equal(aliceSignup.data.user.name, "Alice Example");
  assert.equal(bobSignup.data.user.name, "ಭಾರ್ಗವ್ ಕೆ");
  assert.equal(Object.hasOwn(aliceSignup.data.user, "password_hash"), false);

  const invalidName = await request("/api/auth/signup", {
    method: "POST",
    body: { name: "Person123", email: "invalid-name@example.com", password: "a-secure-password", monthlyIncomePaise: 0 }
  });
  assert.equal(invalidName.response.status, 400);

  const aliceLogin = await request("/api/auth/login", {
    method: "POST",
    body: { email: "alice@example.com", password: "a-secure-password" }
  });
  assert.equal(aliceLogin.data.user.name, "Alice Example");
  assert.equal(Object.hasOwn(aliceLogin.data.user, "password_hash"), false);

  const currentUser = await request("/api/auth/me", { token: aliceLogin.data.token });
  assert.equal(currentUser.data.user.name, "Alice Example");

  const updatedName = await request("/api/auth/me", {
    token: aliceLogin.data.token,
    method: "PUT",
    body: { name: "  Alice Smith  " }
  });
  assert.equal(updatedName.data.user.name, "Alice Smith");

  const unauthorized = await request("/api/dashboard");
  assert.equal(unauthorized.response.status, 401);

  const expense = await request("/api/transactions", {
    token: aliceSignup.data.token,
    method: "POST",
    body: {
      type: "expense",
      category: "Groceries",
      amountPaise: 12500,
      note: "Market",
      transactionDate: new Date().toISOString().slice(0, 10)
    }
  });
  assert.equal(expense.response.status, 201);

  const invalidExpense = await request("/api/transactions", {
    token: aliceSignup.data.token,
    method: "POST",
    body: { type: "expense", category: "Groceries", amountPaise: 0, transactionDate: "2026-99-42" }
  });
  assert.equal(invalidExpense.response.status, 400);

  const aliceDashboard = await request("/api/dashboard", { token: aliceSignup.data.token });
  const bobDashboard = await request("/api/dashboard", { token: bobSignup.data.token });
  assert.equal(aliceDashboard.data.transactions.length, 1);
  assert.equal(aliceDashboard.data.transactions[0].amountPaise, 12500);
  assert.equal(bobDashboard.data.transactions.length, 0);
  assert.equal(aliceDashboard.data.budgets.length, 6);
  assert.equal(aliceDashboard.data.savingsTrend.length, 6);
  assert.equal(aliceDashboard.data.savingsTrend.at(-1).savedPaise, 0);

  const budget = await request("/api/budgets/Groceries", {
    token: aliceSignup.data.token,
    method: "PUT",
    body: { month: new Date().toISOString().slice(0, 7), limitPaise: 900000 }
  });
  assert.equal(budget.data.budget.limitPaise, 900000);

  const goal = await request("/api/goals", {
    token: aliceSignup.data.token,
    method: "POST",
    body: { name: "Emergency fund", targetPaise: 3000000, targetDate: "2027-12-31" }
  });
  assert.equal(goal.response.status, 201);
  assert.equal(goal.data.goals[0].savedPaise, 0);

  const contribution = await request(`/api/goals/${goal.data.goalId}/contributions`, {
    token: aliceSignup.data.token,
    method: "POST",
    body: { amountPaise: 250000 }
  });
  assert.equal(contribution.response.status, 201);
  assert.equal(contribution.data.goal.savedPaise, 250000);

  const updatedAliceDashboard = await request("/api/dashboard", { token: aliceSignup.data.token });
  const updatedBobDashboard = await request("/api/dashboard", { token: bobSignup.data.token });
  assert.equal(updatedAliceDashboard.data.savingsTrend.at(-1).savedPaise, 250000);
  assert.equal(updatedBobDashboard.data.savingsTrend.at(-1).savedPaise, 0);

  const bobGoals = await request("/api/goals", { token: bobSignup.data.token });
  assert.equal(bobGoals.data.goals.length, 0);
  const wrongOwnerContribution = await request(`/api/goals/${goal.data.goalId}/contributions`, {
    token: bobSignup.data.token,
    method: "POST",
    body: { amountPaise: 10000 }
  });
  assert.equal(wrongOwnerContribution.response.status, 404);

  const wrongOwnerDelete = await request(`/api/transactions/${expense.data.transaction.id}`, {
    token: bobSignup.data.token,
    method: "DELETE"
  });
  assert.equal(wrongOwnerDelete.response.status, 404);

  db.prepare("UPDATE users SET name = NULL WHERE email = ?").run("alice@example.com");
  const legacyUser = await request("/api/auth/me", { token: aliceLogin.data.token });
  assert.equal(legacyUser.data.user.name, null);
});

test("government scheme endpoints work with filters and saved list support", async () => {
  const signup = await request("/api/auth/signup", {
    method: "POST",
    body: { name: "Scheme Tester", email: "schemes@example.com", password: "a-secure-password", monthlyIncomePaise: 6000000 }
  });
  assert.equal(signup.response.status, 201);

  const schemes = await request("/api/schemes", { token: signup.data.token });
  assert.equal(schemes.response.status, 200);
  assert.equal(schemes.data.schemes.length, 12);

  const filtered = await request("/api/schemes?category=Insurance", { token: signup.data.token });
  assert.equal(filtered.response.status, 200);
  assert.ok(filtered.data.schemes.every((scheme) => scheme.category === "Insurance"));

  const schemeDetails = await request("/api/schemes/pm-jan-dhan-yojana", { token: signup.data.token });
  assert.equal(schemeDetails.response.status, 200);
  assert.equal(schemeDetails.data.scheme.name.en, "PM Jan Dhan Yojana");

  const localizedSearch = await request(`/api/schemes?search=${encodeURIComponent("प्रधानमंत्री जन धन")}`, { token: signup.data.token });
  assert.ok(localizedSearch.data.schemes.some((scheme) => scheme.id === "pm-jan-dhan-yojana"));

  const saveScheme = await request("/api/schemes/pm-jan-dhan-yojana/save", {
    token: signup.data.token,
    method: "POST"
  });
  assert.equal(saveScheme.response.status, 201);
  assert.equal(saveScheme.data.saved, true);

  const savedList = await request("/api/schemes", { token: signup.data.token });
  assert.ok(savedList.data.savedSchemeIds.includes("pm-jan-dhan-yojana"));

  const recommended = await request("/api/schemes/recommended", { token: signup.data.token });
  assert.equal(recommended.response.status, 200);
  assert.ok(Array.isArray(recommended.data.schemes));

  const removeSave = await request("/api/schemes/pm-jan-dhan-yojana/save", {
    token: signup.data.token,
    method: "DELETE"
  });
  assert.equal(removeSave.response.status, 200);
  assert.equal(removeSave.data.saved, false);
});