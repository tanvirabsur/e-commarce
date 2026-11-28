import { Router } from "express";
import { SellerController } from "../controllers/sellerController.js";
import { authenticate, authorize } from "../middleware/authMiddleware.js";
import { USER_ROLES } from "../config/constants.js";

const router = Router();

// Protect all seller endpoints
router.use(authenticate);
router.use(authorize(USER_ROLES.SELLER, USER_ROLES.ADMIN));

router.get("/dashboard", SellerController.getDashboard);
router.get("/products", SellerController.getProducts);
router.post("/products", SellerController.createProduct);
router.get("/orders", SellerController.getOrders);
router.patch("/orders/:id/fulfillment", SellerController.updateFulfillment);
router.get("/earnings", SellerController.getEarnings);

export default router;
