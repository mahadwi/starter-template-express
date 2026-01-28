import { prisma } from "../../shared/prisma/client.js";
import { hashPassword, comparePassword } from "../../shared/utils/password.js";
import { signToken } from "../../shared/utils/jwt.js";

export const authService = {
  async register({ email, name, password, role }) {
    const exists = await prisma.user.findUnique({ where: { email } });
    if (exists) throw Object.assign(new Error("Email already registered"), { status: 409 });

    const hashed = await hashPassword(password);
    const user = await prisma.user.create({
      data: { email, name, password: hashed, role: role || "KARYAWAN" },
    });

    return { token: signToken(user), user: { id: user.id, email: user.email, name: user.name, role: user.role } };
  },

  async login({ email, password }) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) throw Object.assign(new Error("Invalid email or password"), { status: 401 });

    const ok = await comparePassword(password, user.password);
    if (!ok) throw Object.assign(new Error("Invalid email or password"), { status: 401 });

    return { token: signToken(user), user: { id: user.id, email: user.email, name: user.name, role: user.role } };
  },
};