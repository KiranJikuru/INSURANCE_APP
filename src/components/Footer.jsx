import "./Footer.css";
import { useNavigate } from "react-router-dom";

export default function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="footer">
      <div className="footer-content">
        {/* Footer Section 1: About */}
        <div className="footer-section">
          <h4>About InsureFlow</h4>
          <p>
            InsureFlow is a modern insurance management platform designed to 
            simplify operations for managers, agencies, advisors, and customers.
          </p>
          <div className="social-icons">
            <a href="#" className="social-icon">f</a>
            <a href="#" className="social-icon">t</a>
            <a href="#" className="social-icon">in</a>
          </div>
        </div>

        {/* Footer Section 2: Quick Links */}
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a onClick={() => navigate("/")}>Home</a></li>
            <li><a onClick={() => navigate("/about")}>About Us</a></li>
            <li><a onClick={() => navigate("/services")}>Services</a></li>
            <li><a onClick={() => navigate("/contact")}>Contact</a></li>
          </ul>
        </div>

        {/* Footer Section 3: Services */}
        <div className="footer-section">
          <h4>Services</h4>
          <ul>
            <li><a href="#">Manager Dashboard</a></li>
            <li><a href="#">Agency Management</a></li>
            <li><a href="#">Advisor Tools</a></li>
            <li><a href="#">Customer Portal</a></li>
          </ul>
        </div>

        {/* Footer Section 4: Support */}
        <div className="footer-section">
          <h4>Support</h4>
          <ul>
            <li><a href="#">Documentation</a></li>
            <li><a href="#">Help Center</a></li>
            <li><a href="#">Contact Support</a></li>
            <li><a href="#">Status Page</a></li>
          </ul>
        </div>

        {/* Footer Section 5: Legal */}
        <div className="footer-section">
          <h4>Legal</h4>
          <ul>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#">Cookie Policy</a></li>
            <li><a href="#">Security</a></li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>&copy; 2026 InsureFlow. All rights reserved.</p>
        <div className="footer-bottom-links">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Cookies</a>
        </div>
      </div>
    </footer>
  );
}
