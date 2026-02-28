import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <div style={{ background: "#0077b6", padding: "15px", color: "white" }}>
      <h2>Mera Hospital</h2>
      <Link to="/" style={{ margin: "10px", color: "white" }}>Home</Link>
      <Link to="/about" style={{ margin: "10px", color: "white" }}>About</Link>
      <Link to="/contact" style={{ margin: "10px", color: "white" }}>Contact</Link>
      <Link to="/appointment" style={{ margin: "10px", color: "white" }}>Book Appointment</Link>
    </div>
  );
}

export default Header;
