import { useState } from "react";
import "./Header.css";
import { Link } from "react-router-dom";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggelMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="header">
      <img src="/shared/logo.svg" alt="logo" className="logo" />
      <div className="line"></div>

      {/* Toggle Menu  */}
      <div className="menu-toggle" onClick={toggelMenu}>
        {!isOpen ? (
          <img
            src="/shared/icon-hamburger.svg"
            alt="menu-icon"
            className="menu-icon"
          />
        ) : (
          <div></div>
        )}
      </div>

      {/* Navbar mobile */}
      <nav className={`navbar-mobile ${isOpen ? "active" : ""}`}>
        <div className="btn-close" onClick={toggelMenu}>
          <img
            src="/shared/icon-close.svg"
            alt="menu-icon"
            className="menu-icon close-icon"
          />
        </div>
        <ul className="nav-list-mobile">
          <li className="nav-link-mobile">
            <Link to="/">
              <span className="nav-number">00</span>Home
            </Link>
          </li>
          <li className="nav-link-mobile">
            <Link to="/destination">
              <span className="nav-number">01</span> Destination
            </Link>
          </li>
          <li className="nav-link-mobile">
            <Link to="/crew">
              <span className="nav-number">02</span> Crew
            </Link>
          </li>
          <li className="nav-link-mobile">
            <Link to="/technology">
              <span className="nav-number">03</span> Technology
            </Link>
          </li>
        </ul>
      </nav>

      {/* Navbar Other */}
      <nav className="navbar">
        <ul className="nav-list">
          <li className="nav-link">
            <Link to="/">Home</Link>
          </li>
          <li className="nav-link">
            <Link to="/destination">
              <span className="nav-number">01</span> Destination
            </Link>
          </li>
          <li className="nav-link">
            <Link to="/crew">
              <span className="nav-number">02</span> Crew
            </Link>
          </li>
          <li className="nav-link">
            <Link to="/technology">
              <span className="nav-number">03</span> Technology
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Header;
