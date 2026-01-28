export function requireRoles(...roles) {
  return (req, _res, next) => {
    const role = req.user?.role;
    if (!role) return next(Object.assign(new Error("Forbidden"), { status: 403 }));
    if (!roles.includes(role)) return next(Object.assign(new Error("Insufficient role"), { status: 403 }));
    next();
  };
}