const express = require("express");
const router = express.Router();
const protect = require("../middleware/auth.middleware");
const favController = require("../controllers/favorite.controller");

router.get("/", protect, favController.getFavorites);
router.post("/:productId", protect, favController.addFavorite);
router.delete("/:productId", protect, favController.removeFavorite);

module.exports = router;
