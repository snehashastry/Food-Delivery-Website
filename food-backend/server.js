import express from "express";
import cors from "cors";

import { connectDB } from "./db.js"; // import DB connection
import authRoutes from "./routes/authRoutes.js";
import foodRoutes from "./routes/foodRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";

const app = express();
app.use(cors({ origin: "http://localhost:5173" })); // frontend port
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/foods", foodRoutes);
app.use("/api/cart", cartRoutes);

const PORT = 5000;

// Connect to MongoDB then start server
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
