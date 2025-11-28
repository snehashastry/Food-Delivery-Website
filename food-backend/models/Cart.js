import mongoose from "mongoose";

const CartSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  food: { type: mongoose.Schema.Types.ObjectId, ref: "Food" },
  quantity: { type: Number, default: 1 },
});

export default mongoose.model("Cart", CartSchema);
