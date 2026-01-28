export const usersRepo = (db) => ({
  list: async ({ skip, take }) => {
    const [items, total] = await Promise.all([
      db.user.findMany({
        skip,
        take,
        select: { id: true, email: true, name: true, role: true, isActive: true, createdAt: true },
        orderBy: { createdAt: "desc" },
      }),
      db.user.count(),
    ]);
    return { items, total };
  },
});