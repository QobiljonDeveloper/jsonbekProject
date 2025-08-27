import React, { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import "./Header.scss";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="header">
      <div className="container">
        <nav className="navbar">
          <div className="navbar-logo">
            <h2>
              <a href="#">JsonBek Project</a>
            </h2>
          </div>

          <div className="navbar-toggle" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FiX size={28} /> : <FiMenu size={28} />}
          </div>

          {/* Navbar lists */}
          <ul className={`navbar-lists ${isOpen ? "active" : ""}`}>
            <li>
              <a href="#users" onClick={() => setIsOpen(false)}>
                Users
              </a>
            </li>
            <li>
              <a href="#products" onClick={() => setIsOpen(false)}>
                Maxsulotlar
              </a>
            </li>
            <li>
              <a href="#articles" onClick={() => setIsOpen(false)}>
                Articles
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
