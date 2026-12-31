import React from "react";
import { NavLink, Link } from "react-router-dom";
import logo from "../assets/images/logo.png";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* Brand */}
        <Link to="/" className="brand">
          <img src={logo} alt="Sketchery Logo" />
          <span>Sketchery</span>
        </Link>

        {/* Navigation */}
        <nav className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/order">Order</NavLink>
          <NavLink to="/checkout">Checkout</NavLink>
        </nav>

        {/* CTA Buttons */}
        <div className="nav-cta">
          <Link to="/order" className="cta-btn primary">
            Order Now
          </Link>
          <a
            href="mailto:sketchery@gmail.com"
            className="cta-btn secondary"
          >
            Contact Artist
          </a>
        </div>
      </div>
    </header>
  );
}
