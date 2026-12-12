import jwt from "jsonwebtoken";
import { db } from "../database/db.js";

export function requireAuth(jwtSecret) {
  return async (request, response, next) => {
    const [scheme, token] = (request.get("authorization") || "").split(" ");

    if (scheme !== "Bearer" || !token) {
      return response.status(401).json({ error: "Sign in to continue." });
    }

    try {
      const payload = jwt.verify(token, jwtSecret, { algorithms: ["HS256"] });
      const userId = Number(payload.sub);
      const user = await db.prepare("SELECT id, email FROM users WHERE id = ?").get(userId);

      if (!user) {
        return response.status(401).json({ error: "Your session is no longer valid. Sign in again." });
      }

      request.user = user;
      return next();
    } catch {
      return response.status(401).json({ error: "Your session is invalid or expired. Sign in again." });
    }
  };
}