import { Router } from "express";
import { AuthController } from "../controllers/authController.js";
import { authenticate } from "../middleware/authMiddleware.js";

const router = Router();

router.post("/register", AuthController.registerBuyer);
router.post("/seller/register", AuthController.registerSeller);
router.post("/login", AuthController.login);
router.post("/logout", authenticate, AuthController.logout);
router.get("/me", authenticate, AuthController.getMe);

export default router;
