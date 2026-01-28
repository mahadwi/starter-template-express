import { prisma } from "../../shared/prisma/client.js";
import { usersRepo } from "./users.repo.js";

export const usersService = {
  async list({ page, pageSize }) {
    const repo = usersRepo(prisma);
    const skip = (page - 1) * pageSize;
    return repo.list({ skip, take: pageSize });
  },
};