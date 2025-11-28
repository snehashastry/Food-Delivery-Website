// seed.js
import mongoose from "mongoose";
import Food from "./models/Food.js";

const MONGO_URI = "mongodb+srv://snehashastry10_db_user:f7kZOQvsv4PDZdsM@cluster0.zwehzcs.mongodb.net/food";

const foods = [
  {
    name: "Veg Biryani",
    price: 180,
    image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/02/veg-biryani.jpg"
  },
  {
    name: "Paneer Butter Masala",
    price: 220,
    image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2020/11/paneer-butter-masala.jpg"
  },
  {
    name: "Chicken Shawarma",
    price: 150,
    image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/04/chicken-shawarma.jpg"
  },
  {
    name: "Momos",
    price: 120,
    image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/04/veg-momos.jpg"
  },
  {
    name: "Margherita Pizza",
    price: 260,
    image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/05/margherita-pizza.jpg"
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB connected");

    await Food.deleteMany({});
    console.log("Old food items removed");

    await Food.insertMany(foods);
    console.log("New food items added!");

    mongoose.connection.close();
    console.log("Database connection closed");
  } catch (err) {
    console.error("Seeding error:", err);
    process.exit(1);
  }
};

seedDB();
