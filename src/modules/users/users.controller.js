import { usersService } from "./users.service.js";

export const usersController = {
  list: async (req, res, next) => {
    try {
      const data = await usersService.list(req.query);
      res.json({ ok: true, ...data });
    } catch (e) { next(e); }
  },
};