import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Header.css";
import DarkModeToggle from "../DarkModeToggle/DarkModeToggle";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <header className={`header ${isScrolled ? "scrolled" : ""}`}>
      <div className="header-container">
        <div className="logo">
          <div className="logo-icon">
            <span className="icon-graduation-cap"></span>
          </div>
          <span className="logo-text">iTeach</span>
        </div>

        <nav className={`nav ${isMenuOpen ? "mobile-open" : ""}`}>
          <ul className="nav-list">
            <li>
              <Link
                to="/"
                className={`nav-link ${isActive("/") ? "active" : ""}`}
                onClick={closeMenu}
              >
                Bosh sahifa
              </Link>
            </li>
            <li className="dropdown">
              <div
                className={`nav-link dropdown-toggle ${isActive("/courses") ? "active" : ""}`}
              >
                <Link to="/courses" onClick={closeMenu}>
                  Kurslar
                </Link>
                <span className="icon-chevron-down"></span>
              </div>
              <ul className="dropdown-menu">
                <li>
                  <Link to="/courses#web" onClick={closeMenu}>
                    Web Development
                  </Link>
                </li>
                <li>
                  <Link to="/courses#mobile" onClick={closeMenu}>
                    Mobile Development
                  </Link>
                </li>
                <li>
                  <Link to="/courses#ai" onClick={closeMenu}>
                    AI & Machine Learning
                  </Link>
                </li>
                <li>
                  <Link to="/courses#cyber" onClick={closeMenu}>
                    Cyber Security
                  </Link>
                </li>
              </ul>
            </li>
            <li>
              <Link
                to="/teachers"
                className={`nav-link ${isActive("/teachers") ? "active" : ""}`}
                onClick={closeMenu}
              >
                O'qituvchilar
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className={`nav-link ${isActive("/about") ? "active" : ""}`}
                onClick={closeMenu}
              >
                Biz haqimizda
              </Link>
            </li>
            <li>
              <Link
                to="/blog"
                className={`nav-link ${isActive("/blog") ? "active" : ""}`}
                onClick={closeMenu}
              >
                Blog
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className={`nav-link ${isActive("/contact") ? "active" : ""}`}
                onClick={closeMenu}
              >
                Aloqa
              </Link>
            </li>
          </ul>
        </nav>

        <div className="header-actions">
          <div className="contact-info">
            <a href="tel:+998901234567" className="contact-item">
              <span className="icon-phone"></span>
              <span>+998 90 123 45 67</span>
            </a>
            <a href="mailto:info@iteach.uz" className="contact-item">
              <span className="icon-mail"></span>
              <span>info@iteach.uz</span>
            </a>
          </div>
          <DarkModeToggle />
          <Link to="/admission" className="btn-admission">
            Qabul
          </Link>
          <button className="btn-menu" onClick={toggleMenu}>
            <span className={isMenuOpen ? "icon-x" : "icon-menu"}></span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
