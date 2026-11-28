export class ApiResponse {
  static success(res, data = null, message = "Success", statusCode = 200, meta = {}) {
    return res.status(statusCode).json({
      success: true,
      message,
      data,
      meta: {
        timestamp: new Date().toISOString(),
        requestId: res.req?.id || `req_${Date.now()}`,
        ...meta,
      },
    });
  }

  static error(res, code = "INTERNAL_SERVER_ERROR", message = "An error occurred", statusCode = 500, details = []) {
    return res.status(statusCode).json({
      success: false,
      error: {
        code,
        message,
        details,
      },
      meta: {
        timestamp: new Date().toISOString(),
        requestId: res.req?.id || `req_${Date.now()}`,
      },
    });
  }

  static notFound(res, message = "Resource not found") {
    return this.error(res, "NOT_FOUND", message, 404);
  }

  static badRequest(res, message = "Invalid request payload", details = []) {
    return this.error(res, "BAD_REQUEST", message, 400, details);
  }

  static unauthorized(res, message = "Authentication required") {
    return this.error(res, "UNAUTHORIZED", message, 401);
  }

  static forbidden(res, message = "Access denied") {
    return this.error(res, "FORBIDDEN", message, 403);
  }
}
