import jwt from "jsonwebtoken";
import { User } from "../models/User.js";
import { ApiResponse } from "../views/ApiResponse.js";

export async function authenticate(req, res, next) {
  try {
    let token = null;
    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.split(" ")[1];
    }

    if (!token) {
      return ApiResponse.unauthorized(res, "Authentication token is missing. Please log in.");
    }

    const secret = process.env.JWT_SECRET || "elyqor_super_secret_jwt_key_2026_bangladesh";
    const decoded = jwt.verify(token, secret);

    const user = await User.findById(decoded.id);
    if (!user || user.status !== "active") {
      return ApiResponse.unauthorized(res, "User session has expired or is invalid.");
    }

    req.user = User.sanitize(user);
    next();
  } catch (err) {
    return ApiResponse.unauthorized(res, "Invalid or expired authorization token.");
  }
}

export async function optionalAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      const token = authHeader.split(" ")[1];
      const secret = process.env.JWT_SECRET || "elyqor_super_secret_jwt_key_2026_bangladesh";
      const decoded = jwt.verify(token, secret);
      const user = await User.findById(decoded.id);
      if (user && user.status === "active") {
        req.user = User.sanitize(user);
      }
    }
  } catch (err) {
    // Continue anonymously
  }
  next();
}

export function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return ApiResponse.unauthorized(res, "Authentication required.");
    }

    if (!allowedRoles.includes(req.user.role)) {
      return ApiResponse.forbidden(res, `Access denied. Requires one of: [${allowedRoles.join(", ")}]`);
    }

    next();
  };
}
