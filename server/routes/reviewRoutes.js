import { Router } from "express";
import { ReviewController } from "../controllers/reviewController.js";
import { optionalAuth } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/product/:productId", ReviewController.getProductReviews);
router.post("/", optionalAuth, ReviewController.createReview);

export default router;
