import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <div className="footer-logo">
            <div className="logo-icon">
              <i className="i-icon">i</i>
            </div>
            <span className="logo-text">iTeach</span>
          </div>
          <p className="footer-description">
            IT sohasida kelajak kasblarini shakllantiruvchi yetakchi o'quv markazi
          </p>
          <div className="social-links">
            <a href="#" className="social-link">
              <span className="icon-phone"></span>
            </a>
            <a href="#" className="social-link">
              <span className="icon-mail"></span>
            </a>
            <a href="#" className="social-link">
              <span className="icon-message"></span>
            </a>
            <a href="#" className="social-link">
              <span className="icon-video"></span>
            </a>
          </div>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">Tezkor havolalar</h3>
          <ul className="footer-links">
            <li><a href="/">Bosh sahifa</a></li>
            <li><a href="/courses">Kurslar</a></li>
            <li><a href="/teachers">O'qituvchilar</a></li>
            <li><a href="/about">Biz haqimizda</a></li>
            <li><a href="/blog">Blog</a></li>
            <li><a href="/contact">Aloqa</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">Kurslar</h3>
          <ul className="footer-links">
            <li><a href="/courses">Web Development</a></li>
            <li><a href="/courses">Mobile Development</a></li>
            <li><a href="/courses">AI & Machine Learning</a></li>
            <li><a href="/courses">Cyber Security</a></li>
            <li><a href="/courses">Data Science</a></li>
            <li><a href="/courses">DevOps</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">Aloqa</h3>
          <div className="contact-info">
            <div className="contact-item">
              <span className="icon-location"></span>
              <span>Toshkent, Yunusobod, Amir Temur 123A</span>
            </div>
            <div className="contact-item">
              <span className="icon-phone"></span>
              <span>+998 90 123 45 67</span>
            </div>
            <div className="contact-item">
              <span className="icon-mail"></span>
              <span>info@iteach.uz</span>
            </div>
            <div className="contact-item">
              <span className="icon-clock"></span>
              <span>Du-Juma: 9:00 - 18:00</span>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <p>&copy; 2025 iTeach IT. Barcha huquqlar himoyalangan.</p>
          <div className="footer-bottom-links">
            <a href="#">Maxfiylik siyosati</a>
            <a href="#">Foydalanish shartlari</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
