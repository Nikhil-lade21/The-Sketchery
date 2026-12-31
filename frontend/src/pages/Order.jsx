import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Order() {
  const navigate = useNavigate();

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const [sketchType, setSketchType] = useState("pencil");
  const [size, setSize] = useState("A4");
  const [frame, setFrame] = useState("no");
  const [urgency, setUrgency] = useState("normal");

  const handleImageUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    // ✅ only allow images
    if (!file.type.startsWith("image/")) {
      alert("Please upload a valid image file");
      return;
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const calculatePrice = () => {
    let price = 0;

    // 🎨 Sketch price
    if (sketchType === "pencil") price += 300;
    if (sketchType === "charcoal") price += 500;
    if (sketchType === "color") price += 700;

    // 📏 Size
    if (size === "A3") price += 200;
    if (size === "A2") price += 400;

    // 🖼 Frame
    if (frame === "yes") price += 250;

    // ⚡ Urgency
    if (urgency === "express") price += 300;

    return price;
  };

  const handleCheckout = () => {

    // ❌ Prevent without image
    if (!image) {
      alert("Please upload your photo first");
      return;
    }

    const price = calculatePrice();

    navigate("/checkout", {
      state: {
        image,       // 🔥 VERY IMPORTANT (File object)
        preview,
        sketchType,
        size,
        frame,
        urgency,
        price
      }
    });
  };

  return (
    <div className="form-container">

      <h2>Customize Your Sketch 🎨</h2>

      {/* Upload Image */}
      <div className="form-group">
        <label>Upload Photo</label>
        <input type="file" accept="image/*" onChange={handleImageUpload} />
      </div>

      {/* Preview */}
      {preview && (
        <div className="upload-preview">
          <img src={preview} alt="Preview" />
        </div>
      )}

      {/* Sketch Type */}
      <div className="form-group">
        <label>Sketch Type</label>
        <select value={sketchType} onChange={(e) => setSketchType(e.target.value)}>
          <option value="pencil">Pencil</option>
          <option value="charcoal">Charcoal</option>
          <option value="color">Color</option>
        </select>
      </div>

      {/* Size */}
      <div className="form-group">
        <label>Size</label>
        <select value={size} onChange={(e) => setSize(e.target.value)}>
          <option value="A4">A4</option>
          <option value="A3">A3</option>
          <option value="A2">A2</option>
        </select>
      </div>

      {/* Frame */}
      <div className="form-group">
        <label>Frame</label>
        <select value={frame} onChange={(e) => setFrame(e.target.value)}>
          <option value="no">No</option>
          <option value="yes">Yes</option>
        </select>
      </div>

      {/* Urgency */}
      <div className="form-group">
        <label>Urgency</label>
        <select value={urgency} onChange={(e) => setUrgency(e.target.value)}>
          <option value="normal">Normal</option>
          <option value="express">Express</option>
        </select>
      </div>

      {/* Live Price Preview */}
      <div style={{ marginTop: "15px", fontWeight: "600", color: "#00b894" }}>
        Estimated Price: ₹{calculatePrice()}
      </div>

      <button className="primary-btn" onClick={handleCheckout}>
        Proceed to Checkout →
      </button>

    </div>
  );
}