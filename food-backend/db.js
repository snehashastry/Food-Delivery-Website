// db.js
import mongoose from "mongoose";

const MONGO_URI = "mongodb+srv://snehashastry10_db_user:f7kZOQvsv4PDZdsM@cluster0.zwehzcs.mongodb.net/food";

export const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI); // ❗ No options needed in new Mongoose versions
    console.log("MongoDB connected successfully");
  } catch (err) {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  }
};
