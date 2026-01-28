import { Router } from "express";
import { authRequired } from "../../shared/middlewares/auth.js";
import { requireRoles } from "../../shared/middlewares/rbac.js";
import { validate } from "../../shared/middlewares/validate.js";
import { listUsersQuery } from "./users.validator.js";
import { usersController } from "./users.controller.js";

export const usersRoutes = Router();

usersRoutes.get(
  "/",
  authRequired,
  requireRoles("ADMIN_DINAS"),
  validate({ query: listUsersQuery }),
  usersController.list
);