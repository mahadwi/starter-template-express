import { authService } from "./auth.service.js";
import { created, ok } from "../../shared/utils/response.js";

export const authController = {
  register: async (req, res, next) => {
    try {
      const data = await authService.register(req.body);
      return created(res, data, "Register success");
    } catch (e) {
      next(e);
    }
  },
  login: async (req, res, next) => {
    try {
      const data = await authService.login(req.body);
      return ok(res, data, "Login success");
    } catch (e) {
      next(e);
    }
  },
};