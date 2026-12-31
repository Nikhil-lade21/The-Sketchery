const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({

  /* =========================
     CUSTOMER DETAILS
  ========================= */
  name: {
    type: String,
    required: true
  },

  phone: {
    type: String,
    required: true
  },

  address: {
    type: String,
    required: true
  },


  /* =========================
     ORDER DETAILS
  ========================= */
  sketchType: {
    type: String,
    required: true
  },

  size: {
    type: String,
    required: true
  },

  frame: {
    type: String,
    required: true
  },

  urgency: {
    type: String,
    required: true
  },

  price: {
    type: Number,
    required: true
  },


  /* =========================
     IMAGE
  ========================= */
  image: {
    type: String, // file path (uploads/...)
    required: true
  },


  /* =========================
     STATUS (🔥 future use)
  ========================= */
  status: {
    type: String,
    default: "pending" // pending, completed, delivered
  }

}, {
  timestamps: true // ✅ auto adds createdAt & updatedAt
});

module.exports = mongoose.model("Order", orderSchema);