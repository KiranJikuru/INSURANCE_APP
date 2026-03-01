import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const navItems = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Services", path: "/services" },
    { label: "Contact", path: "/contact" },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo" onClick={() => navigate("/")}> 
          <img src="https://images.unsplash.com/photo-1545239351-1141bd82e8a6?w=64&h=64&fit=crop" alt="logo" className="navbar-logo-img" />
          <span className="navbar-brand">InsureFlow</span>
        </div>

        {/* Hamburger Menu */}
        <div 
          className="hamburger"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Navigation Items */}
        <ul className={`nav-menu ${isMobileMenuOpen ? "active" : ""}`}>
          {navItems.map((item) => (
            <li key={item.path}>
              <a 
                className={`nav-link ${isActive(item.path) ? "active" : ""}`}
                onClick={() => {
                  navigate(item.path);
                  setIsMobileMenuOpen(false);
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Login Button */}
        <button 
          className="navbar-login-btn"
          onClick={() => navigate("/login?role=customer")}
        >
          Talk to us
        </button>
      </div>
    </nav>
  );
}
