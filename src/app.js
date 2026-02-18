const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/auth.routes");
const protect = require("./middleware/auth.middleware");
const productRoutes = require("./routes/product.routes");
const favoriteRoutes = require("./routes/favorite.routes");
const errorHandler = require("./middleware/error.middleware");

const app = express();


app.use(cors());
app.use(express.json());


app.get("/", (req, res) => {
  res.status(200).send("API Running");
});

app.use("/auth", authRoutes);

app.get("/profile", protect, (req, res) => {
  res.status(200).json(req.user);
});

app.use("/products", productRoutes);
app.use("/favorites", favoriteRoutes);


app.use(errorHandler);

module.exports = app;
