import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const MONGO_DB_URI = process.env.MONGO_DB_URI

if (!MONGO_DB_URI) {
  throw new Error("MONGO_DB_URI is not defined");
}

export const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_DB_URI);
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    process.exit(1);
  }
}