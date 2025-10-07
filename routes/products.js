const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

// GET كل المنتجات
router.get("/", async (req, res) => {
    const products = await Product.find();
    res.json(products);
});

// POST إضافة منتج (لوحة الأدمن)
router.post("/", async (req, res) => {
    const product = new Product(req.body);
    await product.save();
    res.json(product);
});

// DELETE حذف منتج
router.delete("/:id", async (req, res) => {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted" });
});

module.exports = router;
