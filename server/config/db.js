import dotenv from "dotenv";
dotenv.config();

export async function connectDB() {
  const uri = process.env.MONGODB_URI;
  console.log(`[Database] Initializing Elyqor Data Store...`);
  
  if (process.env.USE_MONGODB === "true" && uri) {
    try {
      // Dynamic import of mongoose if required
      const mongoose = await import("mongoose");
      await mongoose.connect(uri);
      console.log(`[Database] MongoDB Connected successfully to ${uri}`);
      return { type: "mongodb", status: "connected" };
    } catch (err) {
      console.warn(`[Database] MongoDB connection failed: ${err.message}. Falling back to In-Memory High-Performance Store.`);
      return { type: "in-memory", status: "fallback" };
    }
  } else {
    console.log(`[Database] Running on High-Performance Hybrid In-Memory Model Store (Seed Data Loaded).`);
    return { type: "in-memory", status: "ready" };
  }
}
