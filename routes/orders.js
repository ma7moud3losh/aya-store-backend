const multer = require("multer");
const path = require("path");
const express = require("express");
const router = express.Router();
const Order = require("../models/Order");

// POST إضافة طلب جديد
router.post("/", async (req, res) => {
    const product = new Product({
        name: req.body.name,
        price: req.body.price,
        description: req.body.description,
        image: req.file ? "/uploads/" + req.file.filename : ""
    });
    await product.save();
    res.json(product);
});


module.exports = router;

const storage = multer.diskStorage({
    destination: function(req, file, cb){
        cb(null, "uploads/"); // فولدر الصور
    },
    filename: function(req, file, cb){
        cb(null, Date.now() + path.extname(file.originalname)); // اسم فريد
    }
});
const upload = multer({ storage: storage });
