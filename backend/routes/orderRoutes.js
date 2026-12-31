const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const upload = require("../middleware/upload");

/* =========================
   CREATE ORDER WITH IMAGE
========================= */
router.post("/create", upload.single("image"), async (req, res) => {
  try {

    // 🔥 DEBUG LOGS
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    // ❌ If no image uploaded
    if (!req.file) {
      return res.status(400).json({
        message: "Image is required"
      });
    }

    const order = new Order({
      name: req.body.name,
      phone: req.body.phone,
      address: req.body.address,
      sketchType: req.body.sketchType,
      size: req.body.size,
      frame: req.body.frame,
      urgency: req.body.urgency,
      price: req.body.price,
      image: req.file.path // ✅ stored path
    });

    await order.save();

    res.status(201).json({
      success: true,
      message: "✅ Order saved successfully",
      order
    });

  } catch (error) {

    console.error("❌ ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Error saving order",
      error: error.message
    });

  }
});


/* =========================
   GET ALL ORDERS (🔥 FOR ADMIN)
========================= */
router.get("/all", async (req, res) => {
  try {

    const orders = await Order.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      data: orders
    });

  } catch (error) {

    console.error("❌ FETCH ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Error fetching orders"
    });

  }
});

module.exports = router;