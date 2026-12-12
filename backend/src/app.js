import "dotenv/config";
import { randomBytes } from "node:crypto";
import cors from "cors";
import express from "express";

import { requireAuth } from "./middleware/requireAuth.js";
import { createAuthRouter } from "./routes/auth.js";
import { financeRouter } from "./routes/finance.js";
import { createSchemesRouter } from "./routes/schemes.js";

if (process.env.NODE_ENV === "production" && !process.env.JWT_SECRET) {
  throw new Error("Set JWT_SECRET before starting the API in production.");
}

// Development gets a temporary secret; set JWT_SECRET to keep sessions across restarts.
const jwtSecret = process.env.JWT_SECRET || randomBytes(32).toString("hex");
const app = express();

app.disable("x-powered-by");
const configuredOrigin = process.env.FRONTEND_ORIGIN;
app.use(
  cors({
    origin(origin, callback) {
      const allowedOrigins = new Set([
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        configuredOrigin,
      ].filter(Boolean));

      callback(null, !origin || allowedOrigins.has(origin));
    },
  })
);
app.use(express.json({ limit: "16kb" }));

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok" });
});
app.use("/api/auth", createAuthRouter(jwtSecret));
app.use("/api/schemes", requireAuth(jwtSecret), createSchemesRouter());
app.use("/api", requireAuth(jwtSecret), financeRouter);

app.use((error, _request, response, _next) => {
  if (error instanceof SyntaxError && "body" in error) {
    return response.status(400).json({ error: "Request body must be valid JSON." });
  }
  console.error("API request failed:", error.message);
  return response.status(500).json({ error: "Something went wrong. Please try again." });
});

export { app };
export default app;