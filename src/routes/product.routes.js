const express = require("express");
const router = express.Router();
const productController = require("../controllers/product.controller");
const protect = require("../middleware/auth.middleware");

router.get("/", productController.getProducts);
router.get("/:id", productController.getProductById);

router.post("/", protect, productController.createProduct);
router.put("/:id", protect, productController.updateProduct);
router.delete("/:id", protect, productController.deleteProduct);

module.exports = router;
