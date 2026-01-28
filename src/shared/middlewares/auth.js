import jwt from "jsonwebtoken";
import { env } from "../../config/env.js";

export function authRequired(req, _res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return next(Object.assign(new Error("Missing bearer token"), { status: 401 }));

  try {
    req.user = jwt.verify(token, env.jwtSecret); // { sub, role, email, name }
    next();
  } catch {
    next(Object.assign(new Error("Invalid token"), { status: 401 }));
  }
}