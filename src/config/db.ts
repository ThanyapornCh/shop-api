import mongoose from "mongoose";
import { env } from "./env";

// TODO: ต่อ MongoDB เอง — ใส่ MONGO_URI ใน .env แล้วเอาคอมเมนต์ออก
export async function connectDB() {
  try {
    await mongoose.connect(env.MONGO_URI);
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  }
  // void mongoose;
  // void env;
  // console.log("MongoDB: not connected yet (see src/config/db.ts)");
}
