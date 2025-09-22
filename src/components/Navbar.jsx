import React from "react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <button className="logout-btn">Logout</button>
      </div>
      <div className="navbar-right">
        <span className="tambola-text">Tambola</span>
      </div>
    </nav>
  );
};

export default Navbar;
