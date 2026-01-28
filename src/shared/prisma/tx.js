import { prisma } from "./client.js";

export async function withTx(fn) {
  return prisma.$transaction(async (tx) => fn(tx));
}