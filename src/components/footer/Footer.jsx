import React from "react";
import "./Footer.scss"
const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-wrapper">
          <div className="footer-logo">
            <h2>
              <a href="#">JsonBek Project</a>
            </h2>
          </div>
            <ul className="footer-navigations">
              <li>
                <a href="#">Users</a>
              </li>
              <li>
                <a href="#">Maxsulotlar</a>
              </li>
              <li>
                <a href="#">Maqolalar</a>
              </li>
            </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
