import express from "express";
import cors from "cors";
import helmet from "helmet";
import { env } from "./config/env.js";

import { requestLogger } from "./shared/middlewares/requestLogger.js";
import { errorHandler } from "./shared/middlewares/errorHandler.js";
import { notFound } from "./shared/middlewares/notFound.js";

import { healthRoutes } from "./modules/health/health.routes.js";
import { authRoutes } from "./modules/auth/auth.routes.js";
import { usersRoutes } from "./modules/users/users.routes.js";

export const app = express();

app.use(helmet());
app.use(cors({ origin: env.corsOrigin, credentials: true }));
app.use(express.json({ limit: "5mb" }));

app.use(requestLogger);

app.get("/", (_req, res) => res.json({ ok: true, name: "systemopd-mvc" }));

app.use("/health", healthRoutes);
app.use("/auth", authRoutes);
app.use("/users", usersRoutes);

app.use(notFound);
app.use(errorHandler);