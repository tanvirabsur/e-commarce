import { Router } from "express";
import { OrderController } from "../controllers/orderController.js";
import { optionalAuth, authenticate } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/", optionalAuth, OrderController.createOrder);
router.get("/buyer", authenticate, OrderController.getBuyerOrders);
router.get("/:orderNumber", OrderController.getOrderDetail);
router.post("/:id/cancel", authenticate, OrderController.cancelOrder);

export default router;
