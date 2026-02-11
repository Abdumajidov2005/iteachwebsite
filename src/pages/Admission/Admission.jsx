import React from 'react';
import './Admission.css';

const Admission = () => {
  return (
    <div className="admission">
      <div className="admission-hero">
        <h1 className="page-title">Qabul</h1>
        <p className="page-subtitle">IT kasbiga birinchi qadamni tlang</p>
      </div>

      <div className="admission-container">
        <div className="admission-form">
          <h2>Ariza topshirish</h2>
          <form>
            <div className="form-row">
              <div className="form-group">
                <input type="text" placeholder="Ism" required />
              </div>
              <div className="form-group">
                <input type="text" placeholder="Familiya" required />
              </div>
            </div>
            
            <div className="form-group">
              <input type="email" placeholder="Email" required />
            </div>
            
            <div className="form-group">
              <input type="tel" placeholder="Telefon" required />
            </div>
            
            <div className="form-group">
              <select required>
                <option value="">Kursni tanlang</option>
                <option value="web">Web Development</option>
                <option value="mobile">Mobile Development</option>
                <option value="ai">AI & Machine Learning</option>
                <option value="cyber">Cyber Security</option>
                <option value="data">Data Science</option>
                <option value="devops">DevOps Engineering</option>
              </select>
            </div>
            
            <div className="form-group">
              <select required>
                <option value="">Ta'lim turi</option>
                <option value="offline">Offline</option>
                <option value="online">Online</option>
                <option value="hybrid">Hybrid</option>
              </select>
            </div>
            
            <div className="form-group">
              <textarea placeholder="Qo'shimcha ma'lumot (ixtiyoriy)" rows="4"></textarea>
            </div>
            
            <button type="submit" className="btn-submit">Arizani yuborish</button>
          </form>
        </div>

        <div className="admission-info">
          <div className="info-card">
            <h3>Qabul shartlari</h3>
            <ul>
              <li>Minimum 16 yoshda bo'lish</li>
              <li>Kompyuter bilan ishlashni bilish</li>
              <li>Ingliz tili asoslari (afzal)</li>
              <li>Motivatsiya va intiluvchanlik</li>
            </ul>
          </div>
          
          <div className="info-card">
            <h3>Kerakli hujjatlar</h3>
            <ul>
              <li>Passport nusxasi</li>
              <li>Diplom/attestat nusxasi</li>
              <li>Rasm 3x4 (2 dona)</li>
              <li>Aranizovchi shakni</li>
            </ul>
          </div>
          
          <div className="info-card">
            <h3>Qabul bosqichlari</h3>
            <div className="steps">
              <div className="step">
                <span className="step-number">1</span>
                <span className="step-text">Online ariza</span>
              </div>
              <div className="step">
                <span className="step-number">2</span>
                <span className="step-text">Suhbat</span>
              </div>
              <div className="step">
                <span className="step-number">3</span>
                <span className="step-text">Test topshiriq</span>
              </div>
              <div className="step">
                <span className="step-number">4</span>
                <span className="step-text">Natijalar</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admission;
