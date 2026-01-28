import { prisma } from "../prisma/client.js";

/**
 * actorId bisa null (system job)
 */
export async function writeAudit({ actorId, action, entity, entityId, before, after, meta }) {
  return prisma.auditLog.create({
    data: { actorId, action, entity, entityId, before, after, meta },
  });
}