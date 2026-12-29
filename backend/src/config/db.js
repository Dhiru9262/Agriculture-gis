import mongoose from "mongoose";

export async function connectDB(uri) {
  if (!uri) {
    console.log("MONGODB_URI not set: starting with bundled demo data.");
    return false;
  }
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 2500 });
    console.log("MongoDB connected.");
    return true;
  } catch (error) {
    console.warn("MongoDB unavailable; using bundled demo data:", error.message);
    return false;
  }
}
