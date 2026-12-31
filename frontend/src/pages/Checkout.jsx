import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import { QRCodeCanvas } from "qrcode.react";

export default function Checkout() {

  const location = useLocation();
  const orderData = location.state || {};

  const sketchType = orderData.sketchType || "Not selected";
  const size = orderData.size || "Not selected";
  const frame = orderData.frame || "Not selected";
  const urgency = orderData.urgency || "Not selected";
  const price = orderData.price || 0;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handlePurchase = async () => {

    if (!name || !phone || !address) {
      alert("Please fill all details");
      return;
    }

    if (!orderData.image) {
      alert("Image not found. Please upload again.");
      return;
    }

    try {

      setLoading(true);

      const formData = new FormData();

      // Customer details
      formData.append("name", name);
      formData.append("phone", phone);
      formData.append("address", address);

      // Order details
      formData.append("sketchType", sketchType);
      formData.append("size", size);
      formData.append("frame", frame);
      formData.append("urgency", urgency);
      formData.append("price", price);

      // Image
      formData.append("image", orderData.image);

      await axios.post(
        "http://localhost:5000/api/orders/create",
        formData
      );

      setOrderPlaced(true);
      alert("✅ Order placed successfully! Now complete payment.");

    } catch (error) {
      console.error("UPLOAD ERROR:", error);
      alert("❌ Error uploading order");
    } finally {
      setLoading(false);
    }
  };

  const handleUPIPayment = () => {
    const upiLink = `upi://pay?pa=sketchery@upi&pn=Sketchery&am=${price}&cu=INR`;
    window.location.href = upiLink;
  };

  return (
    <div className="checkout-container">

      {/* ================= ORDER SUMMARY ================= */}
      <div className="checkout-card">
        <h2>Checkout</h2>
        <h3>Order Summary</h3>

        <div className="summary-item">
          <span>Sketch Type</span>
          <span>{sketchType}</span>
        </div>

        <div className="summary-item">
          <span>Size</span>
          <span>{size}</span>
        </div>

        <div className="summary-item">
          <span>Frame</span>
          <span>{frame}</span>
        </div>

        <div className="summary-item">
          <span>Urgency</span>
          <span>{urgency}</span>
        </div>

        <div className="summary-price">
          Total Price: ₹{price}
        </div>

        {/* IMAGE PREVIEW */}
        {orderData.preview && (
          <div style={{ marginTop: "15px" }}>
            <img
              src={orderData.preview}
              alt="Preview"
              style={{
                width: "100%",
                borderRadius: "10px",
                boxShadow: "0 5px 15px rgba(0,0,0,0.2)"
              }}
            />
          </div>
        )}

        {/* QR */}
        <h4 style={{ marginTop: "20px" }}>Scan & Pay</h4>

        <QRCodeCanvas
          value={`upi://pay?pa=sketchery@upi&pn=Sketchery&am=${price}&cu=INR`}
          size={180}
        />

        <p style={{ marginTop: "10px", color: "#555" }}>
          UPI ID: <b>ladenikhil11@okaxis</b>
        </p>

      </div>


      {/* ================= CUSTOMER DETAILS ================= */}
      <div className="checkout-card">
        <h3>Customer Details</h3>

        <div className="form-group">
          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Contact Number</label>
          <input
            type="text"
            placeholder="Enter phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Delivery Address</label>
          <textarea
            placeholder="Enter delivery address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
        </div>

        {/* STEP 1 BUTTON */}
        {!orderPlaced && (
          <button
            className="primary-btn"
            onClick={handlePurchase}
            disabled={loading}
          >
            {loading ? "Processing..." : "Place Order"}
          </button>
        )}

        {/* STEP 2 BUTTON */}
        {orderPlaced && (
          <button
            className="primary-btn"
            onClick={handleUPIPayment}
          >
            Pay Now via UPI
          </button>
        )}

      </div>

    </div>
  );
}