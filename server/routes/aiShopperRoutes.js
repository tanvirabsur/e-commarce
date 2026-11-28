import { Router } from "express";
import { AIShopperController } from "../controllers/aiShopperController.js";

const router = Router();

router.post("/chat", AIShopperController.processBrief);
router.post("/recommendations", AIShopperController.processBrief);

export default router;
