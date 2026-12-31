const express = require("express");
const router = express.Router();

router.post("/create-order", async (req, res) => {
  try {
    const { sketchType, size, frame, urgency } = req.body;

    let amount = 0;

    // Base price
    if (sketchType === "pencil") amount = 438;
    else if (sketchType === "charcoal") amount = 699;
    else if (sketchType === "color") amount = 999;

    // Size pricing
    if (size === "A3") amount += 200;
    if (size === "A2") amount += 400;

    // Frame pricing
    if (frame === "yes") amount += 150;

    // Urgency pricing
    if (urgency === "express") amount += 300;

    return res.json({
      amount
    });
  } catch (error) {
    console.error("Price calculation error:", error);
    return res.status(500).json({
      message: "Price calculation failed"
    });
  }
});

module.exports = router;
