import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact">
      <div className="contact-hero">
        <h1 className="page-title">Aloqa</h1>
        <p className="page-subtitle">Biz bilan bog'laning va savollaringizga javob oling</p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <div className="info-card">
            <div className="info-icon">📍</div>
            <h3>Manzil</h3>
            <p>Toshkent shahri, Yunusobod tumani,<br />Amir Temur ko'chasi, 123A</p>
          </div>
          
          <div className="info-card">
            <div className="info-icon">📞</div>
            <h3>Telefon</h3>
            <p>+998 90 123 45 67</p>
            <p>+998 91 234 56 78</p>
          </div>
          
          <div className="info-card">
            <div className="info-icon">✉️</div>
            <h3>Email</h3>
            <p>info@iteach.uz</p>
            <p>admission@iteach.uz</p>
          </div>
          
          <div className="info-card">
            <div className="info-icon">🕐</div>
            <h3>Ish vaqti</h3>
            <p>Dushanba - Juma: 9:00 - 18:00</p>
            <p>Shanba: 10:00 - 16:00</p>
          </div>
        </div>

        <div className="contact-form">
          <h2>Bizga yozing</h2>
          <form>
            <div className="form-group">
              <input type="text" placeholder="Ismingiz" required />
            </div>
            <div className="form-group">
              <input type="email" placeholder="Email" required />
            </div>
            <div className="form-group">
              <input type="tel" placeholder="Telefon" />
            </div>
            <div className="form-group">
              <select>
                <option>Mavzuni tanlang</option>
                <option>Kurslar haqida</option>
                <option>Qabul</option>
                <option>Boshqa savollar</option>
              </select>
            </div>
            <div className="form-group">
              <textarea placeholder="Xabaringiz" rows="5" required></textarea>
            </div>
            <button type="submit" className="btn-submit">Yuborish</button>
          </form>
        </div>
      </div>

      <div className="map-section">
        <h2>Xaritada</h2>
        <div className="map-placeholder">
          <span>🗺️ Xarita bu yerda bo'ladi</span>
        </div>
      </div>
    </div>
  );
};

export default Contact;
