import React, { useEffect, useState } from "react"; 
import { fetchFoods, addToCart } from "../api";
import FoodItem from "../components/FoodItem";

const Home = () => {
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    const getFoods = async () => {
      const data = await fetchFoods();
      setFoods(data);
    };
    getFoods();
  }, []);

  const handleAddToCart = async (food) => {
    await addToCart({ foodId: food._id, quantity: 1 });
    alert(`${food.name} added to cart!`);
  };

  return (
    <div>
      <h1>Menu</h1>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {foods.map((food) => (
          <FoodItem key={food._id} food={food} onAdd={handleAddToCart} />
        ))}
      </div>
    </div>
  );
};

export default Home;
