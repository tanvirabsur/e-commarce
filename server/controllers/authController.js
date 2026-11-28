import { User } from "../models/User.js";
import { Store } from "../models/Store.js";
import { ApiResponse } from "../views/ApiResponse.js";
import { USER_ROLES } from "../config/constants.js";

export class AuthController {
  static async registerBuyer(req, res) {
    try {
      const { name, email, phone, password } = req.body;
      if (!name || !email || !password) {
        return ApiResponse.badRequest(res, "Name, email, and password are required.");
      }

      const existing = await User.findByEmail(email);
      if (existing) {
        return ApiResponse.badRequest(res, "An account with this email already exists.");
      }

      const user = await User.create({
        name,
        email,
        phone: phone || "",
        password,
        role: USER_ROLES.BUYER,
      });

      const token = User.generateToken(user);
      return ApiResponse.success(res, { user: User.sanitize(user), token }, "Buyer registration successful", 201);
    } catch (err) {
      return ApiResponse.error(res, "REGISTRATION_FAILED", err.message, 500);
    }
  }

  static async registerSeller(req, res) {
    try {
      const { name, email, phone, password, storeName, district, fbPageUrl } = req.body;
      if (!name || !email || !password || !storeName) {
        return ApiResponse.badRequest(res, "Name, email, password, and store name are required.");
      }

      const existing = await User.findByEmail(email);
      if (existing) {
        return ApiResponse.badRequest(res, "An account with this email already exists.");
      }

      // Create Store first
      const store = await Store.create({
        name: storeName,
        ownerName: name,
        phone: phone || "",
        district: district || "Dhaka",
        fbPageUrl: fbPageUrl || "",
        description: `Verified merchant store for ${storeName}`,
      });

      const user = await User.create({
        name,
        email,
        phone: phone || "",
        password,
        role: USER_ROLES.SELLER,
        storeId: store.id,
      });

      const token = User.generateToken(user);
      return ApiResponse.success(
        res,
        { user: User.sanitize(user), store, token },
        "Seller merchant application submitted successfully",
        201
      );
    } catch (err) {
      return ApiResponse.error(res, "SELLER_REGISTRATION_FAILED", err.message, 500);
    }
  }

  static async login(req, res) {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return ApiResponse.badRequest(res, "Email and password are required.");
      }

      const user = await User.findByEmail(email);
      if (!user) {
        return ApiResponse.unauthorized(res, "Invalid email or password.");
      }

      const isMatch = await User.comparePassword(password, user.passwordHash);
      if (!isMatch) {
        return ApiResponse.unauthorized(res, "Invalid email or password.");
      }

      let store = null;
      if (user.storeId) {
        store = await Store.findById(user.storeId);
      }

      const token = User.generateToken(user);
      return ApiResponse.success(
        res,
        { user: User.sanitize(user), store, token },
        "Logged in successfully"
      );
    } catch (err) {
      return ApiResponse.error(res, "LOGIN_FAILED", err.message, 500);
    }
  }

  static async getMe(req, res) {
    try {
      const user = await User.findById(req.user.id);
      if (!user) {
        return ApiResponse.notFound(res, "User not found.");
      }

      let store = null;
      if (user.storeId) {
        store = await Store.findById(user.storeId);
      }

      return ApiResponse.success(res, { user: User.sanitize(user), store });
    } catch (err) {
      return ApiResponse.error(res, "FETCH_ME_FAILED", err.message, 500);
    }
  }

  static async logout(req, res) {
    return ApiResponse.success(res, null, "Logged out successfully");
  }
}
