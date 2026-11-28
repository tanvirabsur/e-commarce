import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { dataStore } from "./DataStore.js";
import { USER_ROLES } from "../config/constants.js";

export class User {
  static async findByEmail(email) {
    if (!email) return null;
    return dataStore.findOne("users", (user) => user.email.toLowerCase() === email.toLowerCase());
  }

  static async findById(id) {
    return dataStore.findById("users", id);
  }

  static async create({ name, email, phone, password, role = USER_ROLES.BUYER, storeId }) {
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const user = dataStore.create("users", {
      name,
      email: email.toLowerCase(),
      phone,
      passwordHash,
      role,
      storeId: role === USER_ROLES.SELLER ? storeId : undefined,
      status: "active",
      addresses: [],
    });

    return user;
  }

  static async comparePassword(plainPassword, passwordHash) {
    return bcrypt.compare(plainPassword, passwordHash);
  }

  static generateToken(user) {
    const secret = process.env.JWT_SECRET || "elyqor_super_secret_jwt_key_2026_bangladesh";
    const expiresIn = process.env.JWT_EXPIRES_IN || "7d";
    return jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
        storeId: user.storeId,
      },
      secret,
      { expiresIn }
    );
  }

  static sanitize(user) {
    if (!user) return null;
    const { passwordHash, ...safeUser } = user;
    return safeUser;
  }
}
