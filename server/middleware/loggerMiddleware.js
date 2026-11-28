export function requestLogger(req, res, next) {
  req.id = `req_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
  res.setHeader("X-Request-Id", req.id);

  const start = Date.now();
  res.on("finish", () => {
    const duration = Date.now() - start;
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} - ${res.statusCode} (${duration}ms) [${req.id}]`);
  });

  next();
}
