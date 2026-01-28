export function notFound(_req, _res, next) {
  next(Object.assign(new Error("Route not found"), { status: 404 }));
}