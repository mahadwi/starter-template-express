import { ZodError } from "zod";
import { logger } from "../utils/logger.js";

export function errorHandler(err, req, res, _next) {
  // Zod
  if (err instanceof ZodError) {
    logger.warn({ path: req.path, issues: err.issues }, "Validation error");
    return res.status(400).json({
      ok: false,
      code: "VALIDATION_ERROR",
      message: "Validation error",
      details: err.issues,
    });
  }

  const status = err.status || 500;

  if (status >= 500) {
    logger.error({ err, path: req.path }, "Unhandled error");
  } else {
    logger.warn({ err: { message: err.message }, path: req.path }, "Handled error");
  }

  return res.status(status).json({
    ok: false,
    code: status === 500 ? "INTERNAL_SERVER_ERROR" : "ERROR",
    message: err.message || "Unexpected error",
  });
}