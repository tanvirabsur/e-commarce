import { Router } from "express";
import { ProductController } from "../controllers/productController.js";

const router = Router();

router.get("/", ProductController.getPublicProducts);
router.get("/trending", ProductController.getTrendingBestSellers);
router.get("/categories", ProductController.getCategories);
router.get("/:slug", ProductController.getProductBySlug);

export default router;
