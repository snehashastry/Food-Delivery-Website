import express from "express";
import Cart from "../models/Cart.js";

const router = express.Router();

// Add to cart
router.post("/", async (req, res) => {
  const { userId, foodId, quantity } = req.body;
  try {
    const cartItem = await Cart.create({ userId, food: foodId, quantity });
    res.json(cartItem);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all cart items (optionally filter by user)
router.get("/", async (req, res) => {
  const { userId } = req.query;
  try {
    const cart = await Cart.find(userId ? { userId } : {}).populate("food");
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
