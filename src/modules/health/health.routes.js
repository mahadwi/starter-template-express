import { Router } from "express";
import { prisma } from "../../shared/prisma/client.js";

export const healthRoutes = Router();

healthRoutes.get("/", async (_req, res) => {
  await prisma.$queryRaw`SELECT 1`;
  res.json({ ok: true, status: "healthy" });
});