require("dotenv").config();
const bcrypt = require("bcryptjs");

const connectDB = require("../config/db");
const User = require("../models/user.model");
const Product = require("../models/product.model");

const seed = async () => {
  try {
    await connectDB();

    await User.deleteMany();
    await Product.deleteMany();

    const password = await bcrypt.hash("123456", 10);

    await User.insertMany([
      { name: "User One", email: "user1@mail.com", password },
      { name: "User Two", email: "user2@mail.com", password }
    ]);

    await Product.insertMany([
      { title: "Laptop", price: 800, description: "Gaming laptop", image: "https://via.placeholder.com/200" },
      { title: "Phone", price: 500, description: "Smartphone", image: "https://via.placeholder.com/200" },
      { title: "Headphones", price: 80, description: "Wireless", image: "https://via.placeholder.com/200" },
      { title: "Keyboard", price: 40, description: "Mechanical", image: "https://via.placeholder.com/200" },
      { title: "Mouse", price: 25, description: "Gaming mouse", image: "https://via.placeholder.com/200" },
      { title: "Monitor", price: 200, description: "24 inch monitor", image: "https://via.placeholder.com/200" },
      { title: "Tablet", price: 300, description: "Android tablet", image: "https://via.placeholder.com/200" },
      { title: "Watch", price: 150, description: "Smart watch", image: "https://via.placeholder.com/200" },
      { title: "Speaker", price: 60, description: "Bluetooth speaker", image: "https://via.placeholder.com/200" },
      { title: "Camera", price: 700, description: "DSLR camera", image: "https://via.placeholder.com/200" }
    ]);

    console.log("Seed data inserted");
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exit(1);
  }
};

seed();

