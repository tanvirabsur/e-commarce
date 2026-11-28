import { Router } from "express";
import { StoreController } from "../controllers/storeController.js";

const router = Router();

router.get("/", StoreController.getAllStores);
router.get("/:slug", StoreController.getStoreBySlug);

export default router;
