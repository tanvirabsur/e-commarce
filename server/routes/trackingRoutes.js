import { Router } from "express";
import { TrackingController } from "../controllers/trackingController.js";

const router = Router();

router.get("/:trackingNumber", TrackingController.trackOrder);

export default router;
