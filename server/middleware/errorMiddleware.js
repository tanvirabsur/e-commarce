import { ApiResponse } from "../views/ApiResponse.js";

export function notFound(req, res) {
  return ApiResponse.notFound(res, `Cannot ${req.method} ${req.originalUrl}`);
}

export function errorHandler(err, req, res, next) {
  console.error(`[Error Handler] ${req.method} ${req.originalUrl}:`, err);
  const statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  const message = err.message || "An unexpected internal server error occurred.";
  return ApiResponse.error(res, "SERVER_ERROR", message, statusCode, process.env.NODE_ENV === "development" ? [err.stack] : []);
}
