import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Brand */}
        <div className="footer-section brand-section">
          <h2>🌾 Village Farmer</h2>

          <p>
            Empowering farmers with technology, knowledge,
            and better opportunities for a brighter future.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>

          <ul>
            <li>
              <a href="/">Home</a>
            </li>

            <li>
              <a href="/about">About</a>
            </li>

            <li>
              <a href="/services">Services</a>
            </li>

            <li>
              <a href="/contact">Contact</a>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div className="footer-section">
          <h3>Our Services</h3>

          <ul>
            <li>
              <a href="/services">Smart Farming</a>
            </li>

            <li>
              <a href="/services">Farm Equipment</a>
            </li>

            <li>
              <a href="/services">Fresh Products</a>
            </li>

            <li>
              <a href="/services">Farmer Support</a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3>Contact Us</h3>

          <p>📍 801, Kulakkarai St, Srivilasapuram, Tamil Nadu</p>
          <p>📞 +91 7868870249</p>
          <p>📧 villagefarmer@gmail.com</p>

          <div className="social-links">
            <a href="#">Facebook</a>
            <a href="#">Instagram</a>
            <a href="#">YouTube</a>
          </div>
        </div>

      </div>

      {/* Bottom Footer */}

      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} Village Farmer.
          All Rights Reserved.
        </p>

        <p>
          Made with ❤️ for Farmers
        </p>

      </div>

    </footer>
  );
}

export default Footer;