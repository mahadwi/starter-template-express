import { Router } from "express";
import { validate } from "../../shared/middlewares/validate.js";
import { authController } from "./auth.controller.js";
import { loginSchema, registerSchema } from "./auth.validator.js";

export const authRoutes = Router();

authRoutes.post("/register", validate({ body: registerSchema }), authController.register);
authRoutes.post("/login", validate({ body: loginSchema }), authController.login);