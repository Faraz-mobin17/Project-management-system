import mongoose from "mongoose";
import { env } from "../config/env.js";

async function connectDatabase() {
  try {
    mongoose.set("strict", true);
    mongoose.set("strictQuery", true);
    await mongoose.connect(env.MONGO_URI, {
      autoIndex: env.NODE_ENV === "production",
      minPoolSize: 5,
      maxPoolSize: 10,
      connectTimeoutMS: 10000,
      socketTimeoutMS: 45000,
    });

    console.log("mongodb connection");
  } catch (error) {
    console.error("MongoDB connection error", error);
    process.exit(1);
  }
}

let isShuttingDown = false;

async function disconnectDatabase() {
  try {
    if (isShuttingDown) return;
    isShuttingDown = true;
    await mongoose.disconnect();
    console.log("Database disconnected");
  } catch (error) {
    throw error;
  }
}

export { connectDatabase, disconnectDatabase };
