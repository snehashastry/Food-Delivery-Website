import React from "react";

const FoodItem = ({ food, onAdd }) => {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: 8,
        padding: 12,
        width: 220,
        textAlign: "center",
      }}
    >
      <img
        src={food.image || "https://via.placeholder.com/150"}
        alt={food.name}
        style={{ width: "100%", height: 150, objectFit: "cover", borderRadius: 8 }}
      />

      <h3>{food.name}</h3>
      <p>₹{food.price}</p>

      <button
        onClick={() => onAdd(food)}
        style={{
          marginTop: 10,
          padding: "8px 12px",
          background: "#ff6600",
          color: "#fff",
          border: "none",
          borderRadius: 5,
          cursor: "pointer",
        }}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default FoodItem;
