import { Router } from "express";
import { CartController } from "../controllers/cartController.js";

const router = Router();

router.post("/quote", CartController.calculateQuote);
router.get("/shipping-rates", CartController.getShippingRates);

export default router;
