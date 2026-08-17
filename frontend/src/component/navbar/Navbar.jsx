import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

import villageFarmerLogo from "../../assets/VillageFarmer.png";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const profileRef = useRef(null);
  const navigate = useNavigate();

  const closeMenu = () => {
    setMenuOpen(false);
  };

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  // Logout
  const handleLogout = () => {
    sessionStorage.removeItem("villageFarmerLoggedIn");

    setProfileOpen(false);
    setMenuOpen(false);

    navigate("/login");
  };

  return (
    <nav className="navbar">

      <div className="navbar-container">

        {/* =========================
            LOGO
        ========================= */}

        <div className="brand">

          <Link
            to="/"
            onClick={closeMenu}
          >
            <img
              src={villageFarmerLogo}
              alt="Village Farmer"
              className="logo"
            />
          </Link>

          <Link
            to="/"
            className="brand-name"
            onClick={closeMenu}
          >
            Village Farmer
          </Link>

        </div>


        {/* =========================
            MOBILE MENU
        ========================= */}

        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>


        {/* =========================
            NAVIGATION
        ========================= */}

        <ul
          className={`nav-links ${
            menuOpen ? "active" : ""
          }`}
        >

          <li>
            <Link
              to="/"
              onClick={closeMenu}
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              to="/about"
              onClick={closeMenu}
            >
              About
            </Link>
          </li>

          <li>
            <Link
              to="/services"
              onClick={closeMenu}
            >
              Services
            </Link>
          </li>

          <li>
            <Link
              to="/contact"
              onClick={closeMenu}
            >
              Contact
            </Link>
          </li>

        </ul>


        {/* =========================
            PROFILE
        ========================= */}

        <div
          className="profile-container"
          ref={profileRef}
        >

          <button
            className="profile-btn"
            onClick={() =>
              setProfileOpen(!profileOpen)
            }
            aria-label="Profile menu"
          >
            👤
          </button>


          {/* Profile Dropdown */}

          {profileOpen && (

            <div className="profile-dropdown">

              <div className="profile-header">

                <div className="profile-avatar">
                  👨‍🌾
                </div>

                <div>
                  <h4>Village Farmer</h4>
                  <p>Farmer Account</p>
                </div>

              </div>


              <div className="profile-divider"></div>


              <Link
                to="/profile"
                className="profile-menu-item"
                onClick={() => {
                  setProfileOpen(false);
                  closeMenu();
                }}
              >
                <span>👤</span>
                Profile
              </Link>


              <Link
                to="/settings"
                className="profile-menu-item"
                onClick={() => {
                  setProfileOpen(false);
                  closeMenu();
                }}
              >
                <span>⚙️</span>
                Settings
              </Link>


              <button
                className="profile-menu-item logout-btn"
                onClick={handleLogout}
              >
                <span>🚪</span>
                Logout
              </button>

            </div>

          )}

        </div>

      </div>

    </nav>
  );
}

export default Navbar;