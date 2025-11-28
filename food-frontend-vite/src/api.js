// src/api.js
const BASE_URL = "http://localhost:5000/api"; // your backend base URL

// Fetch all food items
export const fetchFoods = async () => {
  try {
    const res = await fetch(`${BASE_URL}/foods`);
    return await res.json();
  } catch (error) {
    console.error("Error fetching foods:", error);
    return [];
  }
};

// Login user
export const loginUser = async (credentials) => {
  try {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });
    return await res.json();
  } catch (error) {
    console.error("Login error:", error);
    return null;
  }
};

// Register user
export const registerUser = async (data) => {
  try {
    const res = await fetch(`${BASE_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return await res.json();
  } catch (error) {
    console.error("Register error:", error);
    return null;
  }
};

// Add item to cart
export const addToCart = async (cartItem) => {
  try {
    const res = await fetch(`${BASE_URL}/cart`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cartItem),
    });
    return await res.json();
  } catch (error) {
    console.error("Add to cart error:", error);
    return null;
  }
};

// Fetch cart items
export const fetchCart = async () => {
  try {
    const res = await fetch(`${BASE_URL}/cart`);
    return await res.json();
  } catch (error) {
    console.error("Fetch cart error:", error);
    return [];
  }
};
