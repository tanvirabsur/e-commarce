import { Router } from "express";
import authRoutes from "./authRoutes.js";
import productRoutes from "./productRoutes.js";
import searchRoutes from "./searchRoutes.js";
import storeRoutes from "./storeRoutes.js";
import orderRoutes from "./orderRoutes.js";
import cartRoutes from "./cartRoutes.js";
import reviewRoutes from "./reviewRoutes.js";
import trackingRoutes from "./trackingRoutes.js";
import aiShopperRoutes from "./aiShopperRoutes.js";
import sellerRoutes from "./sellerRoutes.js";
import adminRoutes from "./adminRoutes.js";
import { ApiResponse } from "../views/ApiResponse.js";

const router = Router();

// Health Check
router.get("/health", (req, res) => {
  return ApiResponse.success(res, {
    status: "UP",
    environment: process.env.NODE_ENV || "development",
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
    service: "Elyqor Multi-Vendor Social Commerce REST API",
    version: "1.0.0",
  });
});

// Mount Resource Routes
router.use("/auth", authRoutes);
router.use("/products", productRoutes);
router.use("/search", searchRoutes);
router.use("/stores", storeRoutes);
router.use("/orders", orderRoutes);
router.use("/cart", cartRoutes);
router.use("/reviews", reviewRoutes);
router.use("/tracking", trackingRoutes);
router.use("/ai-shopper", aiShopperRoutes);
router.use("/seller", sellerRoutes);
router.use("/admin", adminRoutes);

export default router;
