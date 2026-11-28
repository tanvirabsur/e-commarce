import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import { requestLogger } from "./middleware/loggerMiddleware.js";
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";
import apiRoutes from "./routes/apiRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:3000";

// 1. CORS Configuration
app.use(
  cors({
    origin: [CLIENT_ORIGIN, "http://localhost:3000", "http://127.0.0.1:3000"],
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Request-Id"],
  })
);

// 2. Request Parsing
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// 3. Structured Request Logger
app.use(requestLogger);

// 4. Root API Explorer
app.get("/", (req, res) => {
  res.json({
    name: "Elyqor Multi-Vendor Social Commerce REST API",
    architecture: "MVC (Model-View-Controller)",
    version: "1.0.0",
    status: "online",
    docs: "/api/v1/health",
    endpoints: {
      health: "/api/v1/health",
      auth: "/api/v1/auth",
      products: "/api/v1/products",
      search: "/api/v1/search",
      stores: "/api/v1/stores",
      orders: "/api/v1/orders",
      cart: "/api/v1/cart",
      reviews: "/api/v1/reviews",
      tracking: "/api/v1/tracking",
      aiShopper: "/api/v1/ai-shopper",
      seller: "/api/v1/seller",
      admin: "/api/v1/admin",
    },
  });
});

// 5. Mount API v1
app.use("/api/v1", apiRoutes);

// 6. Error & 404 Handlers
app.use(notFound);
app.use(errorHandler);

// 7. Server Initialization
async function startServer() {
  await connectDB();
  
  const server = app.listen(PORT, () => {
    console.log(`
=====================================================
  ✦ Elyqor Social Commerce REST API (MVC) ✦
  Status      : Online & Ready
  Environment : ${process.env.NODE_ENV || "development"}
  Listening   : http://localhost:${PORT}
  Health Check: http://localhost:${PORT}/api/v1/health
  Base URL    : http://localhost:${PORT}/api/v1
=====================================================
    `);
  });

  return server;
}

import { fileURLToPath } from "url";
import path from "path";

// Auto-run only if executed directly (e.g. node server/server.js)
const currentFilePath = fileURLToPath(import.meta.url);
const executedFilePath = process.argv[1] ? path.resolve(process.argv[1]) : "";

if (currentFilePath === executedFilePath) {
  startServer().catch((err) => {
    console.error("Failed to start Elyqor Server:", err);
    process.exit(1);
  });
}

export default app;
