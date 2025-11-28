import React, { useEffect, useState } from "react";
import { fetchCart } from "../api";

const Cart = () => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const getCart = async () => {
      const data = await fetchCart();
      setCart(data || []);
    };
    getCart();
  }, []);

  const total = cart?.reduce(
    (acc, item) => acc + (item?.food?.price || 0) * item.quantity,
    0
  );

  return (
    <div>
      <h2>Your Cart</h2>

      {cart.length === 0 && <p>Your cart is empty.</p>}

      {cart.map((item) => (
        <div key={item._id}>
          {item.food.name} x {item.quantity} = ₹
          {item.food.price * item.quantity}
        </div>
      ))}

      <h3>Total: ₹{total}</h3>
    </div>
  );
};

export default Cart;
