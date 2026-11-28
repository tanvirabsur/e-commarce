import app from "./server.js";

const PORT = 5055;

async function runTests() {
  console.log("--------------------------------------------------");
  console.log("🧪 Starting Elyqor MVC REST API Automated Tests...");
  console.log("--------------------------------------------------");

  const server = app.listen(PORT, async () => {
    const baseUrl = `http://127.0.0.1:${PORT}/api/v1`;
    let passed = 0;
    let failed = 0;

    async function test(name, fn) {
      try {
        await fn();
        console.log(`  ✓ [PASS] ${name}`);
        passed++;
      } catch (err) {
        console.error(`  ✗ [FAIL] ${name}:`, err.message);
        failed++;
      }
    }

    try {
      // 1. Health check
      await test("GET /api/v1/health", async () => {
        const res = await fetch(`${baseUrl}/health`);
        const json = await res.json();
        if (!json.success || json.data.status !== "UP") throw new Error("Health check not UP");
      });

      // 2. Auth login
      let token = "";
      await test("POST /api/v1/auth/login (Admin Credentials)", async () => {
        const res = await fetch(`${baseUrl}/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: "admin@elyqor.com", password: "password123" }),
        });
        const json = await res.json();
        if (!json.success || !json.data.token) throw new Error("Login failed");
        token = json.data.token;
      });

      // 3. Products list
      await test("GET /api/v1/products", async () => {
        const res = await fetch(`${baseUrl}/products`);
        const json = await res.json();
        if (!json.success || !Array.isArray(json.data.products) || json.data.products.length === 0) {
          throw new Error("Product listing returned empty");
        }
      });

      // 4. Product by slug
      await test("GET /api/v1/products/:slug", async () => {
        const res = await fetch(`${baseUrl}/products/ultra-2-titanium-smartwatch-amoled`);
        const json = await res.json();
        if (!json.success || !json.data.product || !json.data.store) {
          throw new Error("Product detail or store missing");
        }
      });

      // 5. Fiverr-Style Search
      await test("GET /api/v1/search (Fiverr List View)", async () => {
        const res = await fetch(`${baseUrl}/search?q=runner&viewMode=list`);
        const json = await res.json();
        if (!json.success || json.data.viewMode !== "list" || json.data.results.length === 0) {
          throw new Error("Fiverr search results missing");
        }
        if (!json.data.results[0].startingAtPriceFormatted) {
          throw new Error("Missing startingAtPriceFormatted in Fiverr view");
        }
      });

      // 6. Live Autocomplete Search
      await test("GET /api/v1/search/autocomplete", async () => {
        const res = await fetch(`${baseUrl}/search/autocomplete?q=titanium`);
        const json = await res.json();
        if (!json.success || json.data.suggestions.length === 0) {
          throw new Error("Autocomplete returned 0 matches");
        }
      });

      // 7. Cart Delivery Quote with Bangladesh District Matrix
      await test("POST /api/v1/cart/quote (District Pricing: Dhaka ৳60 vs Chittagong ৳110)", async () => {
        const resDhaka = await fetch(`${baseUrl}/cart/quote`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            district: "dhaka",
            items: [{ id: "prd_01", quantity: 1 }],
          }),
        });
        const jsonDhaka = await resDhaka.json();
        if (jsonDhaka.data.shippingCharge !== 60) {
          throw new Error(`Expected Dhaka shipping charge 60, got ${jsonDhaka.data.shippingCharge}`);
        }

        const resCtg = await fetch(`${baseUrl}/cart/quote`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            district: "chittagong",
            items: [{ id: "prd_01", quantity: 1 }],
          }),
        });
        const jsonCtg = await resCtg.json();
        if (jsonCtg.data.shippingCharge !== 110) {
          throw new Error(`Expected Chittagong shipping charge 110, got ${jsonCtg.data.shippingCharge}`);
        }
      });

      // 8. Tracking Order by Courier Code
      await test("GET /api/v1/tracking/:trackingNumber", async () => {
        const res = await fetch(`${baseUrl}/tracking/ST-BD-89210-DH`);
        const json = await res.json();
        if (!json.success || !json.data.timeline || json.data.timeline.length === 0) {
          throw new Error("Order tracking timeline missing");
        }
      });

      // 9. AI Personal Shopper Brief Parser (Banglish/Bengali support)
      await test("POST /api/v1/ai-shopper/chat (Banglish Brief)", async () => {
        const res = await fetch(`${baseUrl}/ai-shopper/chat`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            prompt: "Amar biyer jonno premium silk saree lagbe under 7000 tk",
          }),
        });
        const json = await res.json();
        if (!json.success || json.data.suggestedProducts.length === 0) {
          throw new Error("AI Shopper could not curate products for brief");
        }
      });

      // 10. Admin KPI Endpoint (Protected with JWT)
      await test("GET /api/v1/admin/kpi (Protected Route)", async () => {
        const res = await fetch(`${baseUrl}/admin/kpi`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const json = await res.json();
        if (!json.success || !json.data.kpi.totalGMVBDT) {
          throw new Error("Admin KPI payload invalid");
        }
      });

      console.log("--------------------------------------------------");
      console.log(`📊 Test Results: ${passed} Passed, ${failed} Failed`);
      console.log("--------------------------------------------------");

      server.close(() => {
        process.exit(failed > 0 ? 1 : 0);
      });
    } catch (outerErr) {
      console.error("Test execution fatal error:", outerErr);
      server.close(() => process.exit(1));
    }
  });
}

runTests();
