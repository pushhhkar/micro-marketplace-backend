const mongoose = require("mongoose");
const User = require("../models/user.model");

exports.addFavorite = async (req, res) => {
  try {
    const user = req.user;
    const productId = req.params.productId;

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

    const alreadyExists = user.favorites.some(
      id => id.toString() === productId
    );

    if (!alreadyExists) {
      user.favorites.push(productId);
      await user.save();
    }

    res.status(200).json({ message: "Added to favorites" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.removeFavorite = async (req, res) => {
  try {
    const user = req.user;
    const productId = req.params.productId;

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

    user.favorites = user.favorites.filter(
      id => id.toString() !== productId
    );

    await user.save();

    res.status(200).json({ message: "Removed from favorites" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.getFavorites = async (req, res) => {
  try {
    const user = await req.user.populate("favorites");
    res.status(200).json(user.favorites);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

