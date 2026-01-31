"use client";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className={`navbar ${isOpen ? "open" : ""}`}>
      <div className="navbar-logo">
        <div className="logo-icon"></div>
        <span>Kalender</span>
        <div className="navbar-toggle" onClick={toggleMenu}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>
      <ul className="navbar-links">
        <li>
          <a href="#" className="active">
            Home
          </a>
        </li>
        <li>
          <a href="#">About</a>
        </li>
        <li>
          <a href="#">Features</a>
        </li>
        <li>
          <a href="#">Integrations</a>
        </li>
        <li>
          <a href="#">Pricing</a>
        </li>
      </ul>
      <div className="navbar-cta">
        <a href="#" className="btn-cta">
          Start For Free
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
