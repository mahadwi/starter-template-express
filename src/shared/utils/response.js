export function ok(res, data = null, message = "OK", meta = null) {
  return res.status(200).json({
    ok: true,
    message,
    data,
    meta,
  });
}

export function created(res, data = null, message = "Created", meta = null) {
  return res.status(201).json({
    ok: true,
    message,
    data,
    meta,
  });
}

export function fail(res, status = 400, code = "ERROR", message = "Request failed", details = null) {
  return res.status(status).json({
    ok: false,
    code,
    message,
    details,
  });
}