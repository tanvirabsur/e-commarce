import { dataStore } from "../models/DataStore.js";
import { ApiResponse } from "../views/ApiResponse.js";
import { AIShopperPresenter } from "../views/ViewPresenters.js";
import { APPROVAL_STATUSES } from "../config/constants.js";

export class AIShopperController {
  static async processBrief(req, res) {
    try {
      const { prompt = "", conversationHistory = [] } = req.body;

      if (!prompt.trim()) {
        return ApiResponse.badRequest(res, "Please provide your shopping brief or preference.");
      }

      const lower = prompt.toLowerCase();
      let matchedProducts = [];
      let criteria = {};
      let responseText = "";

      // 1. Budget Detection (e.g. "under 3000", "7000 tk", "5000 er moddhe")
      const budgetMatch = lower.match(/(?:under|below|kom|moddhe|less than|budget)\s*(?:tk|bdt|৳)?\s*(\d{3,6})/i) ||
                          lower.match(/(\d{3,6})\s*(?:tk|bdt|taka|৳)/i);
      const budgetLimit = budgetMatch ? parseInt(budgetMatch[1], 10) : null;
      if (budgetLimit) criteria.maxBudget = budgetLimit;

      const allApproved = dataStore.find("products", (p) => p.approvalStatus === APPROVAL_STATUSES.APPROVED);

      // 2. Category / Occasion Analysis
      if (lower.includes("saree") || lower.includes("shari") || lower.includes("biye") || lower.includes("wedding") || lower.includes("silk") || lower.includes("jamdani")) {
        criteria.category = "Artisan Silk & Sarees";
        matchedProducts = allApproved.filter((p) => p.categorySlug === "traditional-fashion");
        responseText = `I have curated genuine handloom Rajshahi mulberry silks and traditional artisan sarees${budgetLimit ? ` within your budget of ৳${budgetLimit.toLocaleString("en-BD")}` : ""}. Each saree is hand-inspected for authentic zari work.`;
      } else if (lower.includes("shoe") || lower.includes("sneaker") || lower.includes("runner") || lower.includes("juta") || lower.includes("walk")) {
        criteria.category = "Footwear & Shoes";
        matchedProducts = allApproved.filter((p) => p.categorySlug === "footwear");
        responseText = `Here are our highest-rated ergonomic sneakers and casual runners${budgetLimit ? ` under ৳${budgetLimit.toLocaleString("en-BD")}` : ""}. Built with dual-density air cushion soles for everyday comfort.`;
      } else if (lower.includes("honey") || lower.includes("modhu") || lower.includes("tea") || lower.includes("cha") || lower.includes("organic") || lower.includes("khabar")) {
        criteria.category = "Organic Food";
        matchedProducts = allApproved.filter((p) => p.categorySlug === "organic-food");
        responseText = `Here are pure Sundarbans raw forest honey and organic pantry essentials. 100% lab-tested and ethically sourced from local harvesters.`;
      } else if (lower.includes("watch") || lower.includes("smartwatch") || lower.includes("gadget") || lower.includes("clock") || lower.includes("ghori")) {
        criteria.category = "Smart Wearables";
        matchedProducts = allApproved.filter((p) => p.categorySlug === "smartwatches");
        responseText = `Take a look at our AMOLED titanium smartwatches with wireless fast charging and Bluetooth calling.`;
      } else if (lower.includes("earbud") || lower.includes("headphone") || lower.includes("audio") || lower.includes("sound") || lower.includes("anc")) {
        criteria.category = "Audio & Accessories";
        matchedProducts = allApproved.filter((p) => p.categorySlug === "audio");
        responseText = `Here are our top-rated 45dB Active Noise Cancellation earbuds with crystal-clear spatial audio.`;
      } else if (lower.includes("bag") || lower.includes("tote") || lower.includes("canvas") || lower.includes("backpack")) {
        criteria.category = "Bags & Totes";
        matchedProducts = allApproved.filter((p) => p.categorySlug === "bags");
        responseText = `Here are durable heavyweight cotton canvas totes and artisan bags made by certified Bangladeshi makers.`;
      } else {
        // Broad search across name & description
        matchedProducts = allApproved.filter((p) => {
          return (
            lower.includes(p.name.toLowerCase()) ||
            p.name.toLowerCase().split(" ").some((word) => word.length > 3 && lower.includes(word))
          );
        });

        if (matchedProducts.length === 0) {
          matchedProducts = allApproved.slice(0, 3);
          responseText = `I couldn't find an exact match for that brief, but here are our top-trending verified artisan pieces loved by Elyqor customers:`;
        } else {
          responseText = `Based on your brief, I selected these verified merchant products that best match what you're looking for:`;
        }
      }

      // Apply budget filter if detected
      if (budgetLimit) {
        const withinBudget = matchedProducts.filter((p) => p.price <= budgetLimit);
        if (withinBudget.length > 0) {
          matchedProducts = withinBudget;
        }
      }

      const payload = AIShopperPresenter.response(responseText, matchedProducts.slice(0, 4), criteria);
      return ApiResponse.success(res, payload);
    } catch (err) {
      return ApiResponse.error(res, "AI_SHOPPER_ERROR", err.message, 500);
    }
  }
}
