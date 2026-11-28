import { Router } from "express";
import { SearchController } from "../controllers/searchController.js";

const router = Router();

router.get("/", SearchController.searchProducts);
router.get("/autocomplete", SearchController.getAutocompleteSuggestions);

export default router;
