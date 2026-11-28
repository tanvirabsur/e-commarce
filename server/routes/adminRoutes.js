import { Router } from "express";
import { AdminController } from "../controllers/adminController.js";
import { authenticate, authorize } from "../middleware/authMiddleware.js";
import { USER_ROLES } from "../config/constants.js";

const router = Router();

// Protect all admin endpoints
router.use(authenticate);
router.use(authorize(USER_ROLES.ADMIN, USER_ROLES.AUTHORITY));

router.get("/kpi", AdminController.getKPI);
router.get("/moderation/pending", AdminController.getPendingModeration);
router.post("/moderation/:id", AdminController.moderateProduct);
router.get("/sellers", AdminController.getSellers);
router.patch("/sellers/:id/verify", AdminController.toggleSellerVerification);
router.get("/finance/ledger", AdminController.getFinanceLedger);
router.get("/seo/audit", AdminController.getSEOAudit);

export default router;
