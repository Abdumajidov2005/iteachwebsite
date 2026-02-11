import React from 'react';
import './About.css';

const About = () => {
  const stats = [
    { number: '500+', label: 'Bitiruvchi' },
    { number: '15+', label: 'Kurslar' },
    { number: '95%', label: 'Ishga joylashish' },
    { number: '4.9', label: 'Baholash' },
    { number: '8+', label: 'Yillik tajriba' },
    { number: '20+', label: 'O\'qituvchilar' }
  ];

  const values = [
    {
      icon: '🎯',
      title: 'Maqsadga yo\'naltirilganlik',
      description: 'Har bir o\'quvchining maqsadiga erishishi uchun individual yondashuv'
    },
    {
      icon: '🚀',
      title: 'Innovatsiya',
      description: 'Eng so\'nggi texnologiyalar va zamonaviy o\'qitish usullari'
    },
    {
      icon: '🤝',
      title: 'Hamkorlik',
      description: 'O\'quvchilar, o\'qituvchilar va IT kompaniyalari o\'rtasida mustahkam aloqalar'
    },
    {
      icon: '📚',
      title: 'Sifat',
      description: 'Yuqori sifatli ta\'lim va amaliy bilimlarni ta\'minlash'
    }
  ];

  const team = [
    {
      name: 'Ali Karimov',
      position: 'CEO & Founder',
      experience: '10+ yil IT tajribasi',
      image: '👨‍💼'
    },
    {
      name: 'Dilora Ahmedova',
      position: 'CTO',
      experience: '8+ yil dasturchilik tajribasi',
      image: '👩‍💻'
    },
    {
      name: 'Bekzod Toshov',
      position: 'Head Instructor',
      experience: '12+ yil o\'qituvchilik tajribasi',
      image: '👨‍🏫'
    },
    {
      name: 'Nodira Saidova',
      position: 'Student Success Manager',
      experience: '6+ yil talabalar bilan ishlash tajribasi',
      image: '👩‍🎓'
    }
  ];

  return (
    <div className="about">
      <div className="about-hero">
        <div className="hero-content">
          <h1 className="hero-title">Biz haqimizda</h1>
          <p className="hero-subtitle">iTeach IT - kelajakning IT mutaxassislarini tayyorlaydigan yetakchi o\'quv markazi</p>
          <p className="hero-description">
            2016-yildan beri 500+ dan ortiq o\'quvchilar IT sohasiga kirib, 
            nufuzli kompaniyalarda faoliyat yuritmoqda. Biz har bir o\'quvchining 
            muvaffaqiyatini o\'z muvaffaqiyatimiz deb hisoblaymiz.
          </p>
        </div>
        <div className="hero-image">
          <div className="hero-placeholder">
            <span className="hero-icon">🏫</span>
          </div>
        </div>
      </div>

      <section className="stats-section">
        <div className="stats-container">
          {stats.map((stat, index) => (
            <div key={index} className="stat-item">
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mission-section">
        <div className="mission-content">
          <h2 className="section-title">Missiyamiz</h2>
          <p className="mission-text">
            O\'zbekistonda sifatli IT ta\'limini rivojlantirib, yoshlarni zamonaviy 
            texnologiyalar sohasida professional mutaxassislar sifatida tayyorlash. 
            Biz har bir o\'quvchining potentsialini ochish va ularni global IT bozorida 
            raqobatbardosh bo\'lishiga yordam berishni maqsad qilganmiz.
          </p>
        </div>
      </section>

      <section className="values-section">
        <h2 className="section-title">Qadriyatlarimiz</h2>
        <div className="values-grid">
          {values.map((value, index) => (
            <div key={index} className="value-card">
              <div className="value-icon">{value.icon}</div>
              <h3 className="value-title">{value.title}</h3>
              <p className="value-description">{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="team-section">
        <h2 className="section-title">Jamoa</h2>
        <div className="team-grid">
          {team.map((member, index) => (
            <div key={index} className="team-member">
              <div className="member-avatar">
                <span className="avatar-icon">{member.image}</span>
              </div>
              <h3 className="member-name">{member.name}</h3>
              <p className="member-position">{member.position}</p>
              <p className="member-experience">{member.experience}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="history-section">
        <div className="history-content">
          <h2 className="section-title">Tariximiz</h2>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-year">2016</div>
              <div className="timeline-content">
                <h3>Boshlanish</h3>
                <p>iTeach IT tashkil etildi, dastlabki 15 o'quvchi qabul qilindi</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2018</div>
              <div className="timeline-content">
                <h3>Kengayish</h3>
                <p>Yangi kurslar qo'shildi, 100+ o'quvchi bitirdi</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2020</div>
              <div className="timeline-content">
                <h3>Online ta'lim</h3>
                <p>Pandemiya sabab online ta'lim platformasi ishga tushdi</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2023</div>
              <div className="timeline-content">
                <h3>Xalqaro hamkorlik</h3>
                <p>Xalqaro IT kompaniyalari bilan hamkorlik boshlandi</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2025</div>
              <div className="timeline-content">
                <h3>Hozirgi kunda</h3>
                <p>500+ bitiruvchi, 95% ishga joylashish darajasi</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
