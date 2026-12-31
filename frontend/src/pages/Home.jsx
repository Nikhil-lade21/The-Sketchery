import React from "react";
import { useNavigate } from "react-router-dom";
import cat1 from "../assets/images/cat1.jpg";
import cat2 from "../assets/images/cat2.jpg";
import cat3 from "../assets/images/cat3.jpg";
import cat4 from "../assets/images/cat4.jpg";

export default function Home() {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-text">
          <h1>Turn Your Photos into Art 🎨</h1>
          <p>
            Upload your photos and transform them into beautiful hand-drawn
            portrait sketches created by skilled artists.
          </p>
          <button onClick={() => navigate("/order")}>
            Start Your Sketch
          </button>
        </div>

        <div className="hero-images">
          <img src={cat1} alt="Sketch sample" />
          <img src={cat2} alt="Sketch sample" />
          <img src={cat3} alt="Sketch sample" />
          <img src={cat4} alt="Sketch sample" />
        </div>
      </div>
    </section>
  );
}
