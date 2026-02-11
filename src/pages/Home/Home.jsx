import React, { useState, useEffect } from 'react';
import './Home.css';

const Home = () => {
  const [activeFeature, setActiveFeature] = useState(0);
  const [stats, setStats] = useState([0, 0, 0, 0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const targetStats = [500, 15, 95, 4.9];
    const duration = 2000;
    const steps = 50;
    const increment = targetStats.map(stat => stat / steps);
    let currentStep = 0;

    const timer = setInterval(() => {
      if (currentStep < steps) {
        setStats(prev => prev.map((stat, i) => 
          i === 3 ? Math.min(stat + increment[i], targetStats[i]) : Math.floor(stat + increment[i])
        ));
        currentStep++;
      } else {
        clearInterval(timer);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, []);

  const features = [
    {
      icon: 'icon-users',
      title: 'Tajribali o\'qituvchilar',
      description: 'IT sohasida 5+ yillik tajribaga ega mutaxassislar dars beradi',
      color: '#00985b'
    },
    {
      icon: 'icon-code',
      title: 'Amaliy loyihalar',
      description: 'Real loyihalar ustida ishlash orqali tajriba orting',
      color: '#080820'
    },
    {
      icon: 'icon-trophy',
      title: 'Sertifikatlash',
      description: 'Kurs oxirida xalqaro miqyosda tan olingan sertifikat',
      color: '#00985b'
    },
    {
      icon: 'icon-briefcase',
      title: 'Karyera markazi',
      description: 'Bitiruvchilar uchun ish topish va karyera maslahatlari',
      color: '#080820'
    }
  ];

  const courses = [
    {
      icon: 'icon-globe',
      title: 'Web Development',
      description: 'Frontend va Backend dasturlash',
      duration: '6 oy',
      level: 'Boshlang\'ich',
      students: 150
    },
    {
      icon: 'icon-mobile',
      title: 'Mobile Development',
      description: 'React Native va Flutter',
      duration: '5 oy',
      level: 'O\'rta',
      students: 120
    },
    {
      icon: 'icon-chip',
      title: 'AI & Machine Learning',
      description: 'Sun\'iy intellekt asoslari',
      duration: '8 oy',
      level: 'O\'rta',
      students: 80
    }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background">
          <div className="hero-particles"></div>
          <div className="hero-grid"></div>
        </div>
        
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="icon-lightning"></span>
              <span>IT ta'limining yangi davri</span>
            </div>
            
            <h1 className="hero-title">
              <span className="title-gradient">iTeach</span> IT
            </h1>
            
            <p className="hero-subtitle">
              Kelajakning IT mutaxassislarini tayyorlaymiz
            </p>
            
            <p className="hero-description">
              Zamonaviy texnologiyalar, tajribali o'qituvchilar va amaliy bilimlar bilan 
              IT sohasida muvaffaqiyatli karyera boshlang!
            </p>
            
            <div className="hero-buttons">
              <button className="btn btn-primary">
                Kurslarni ko'rish
                <span className="icon-arrow-right"></span>
              </button>
              <button className="btn btn-secondary">
                <span className="icon-play"></span>
                Bepul dars
              </button>
            </div>
            
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-number">{stats[0]}+</div>
                <div className="stat-label">Bitiruvchi</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{stats[1]}+</div>
                <div className="stat-label">Kurslar</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{stats[2]}%</div>
                <div className="stat-label">Ishga joylashish</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{stats[3]}</div>
                <div className="stat-label">Baholash</div>
              </div>
            </div>
          </div>
          
          <div className="hero-visual">
            <div className="hero-card">
              <div className="card-content">
                <span className="icon-desktop"></span>
                <h3>Web Development</h3>
                <p>Eng talabgor kasb</p>
                <div className="card-progress">
                  <div className="progress-bar"></div>
                </div>
              </div>
            </div>
            
            <div className="floating-elements">
              <div className="float-element float-1">
                <span className="icon-code"></span>
              </div>
              <div className="float-element float-2">
                <span className="icon-globe"></span>
              </div>
              <div className="float-element float-3">
                <span className="icon-rocket"></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Nega iTeach IT?</h2>
            <p className="section-subtitle">
              Bizning afzalliklarimiz sizning muvaffaqiyatingiz kafolati
            </p>
          </div>
          
          <div className="features-grid">
            {features.map((feature, index) => (
              <div 
                key={index}
                className={`feature-card ${activeFeature === index ? 'active' : ''}`}
                onMouseEnter={() => setActiveFeature(index)}
              >
                <div className="feature-icon" style={{ color: feature.color }}>
                  <span className={feature.icon}></span>
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
                <div className="feature-hover">
                  <span className="icon-chevron-right"></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Preview */}
      <section className="courses-preview">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Mashhur kurslar</h2>
            <p className="section-subtitle">
              IT bozorida eng ko'ralgan yo'nalishlar
            </p>
          </div>
          
          <div className="courses-grid">
            {courses.map((course, index) => (
              <div key={index} className="course-card">
                <div className="course-header">
                  <div className="course-icon">
                    <span className={course.icon}></span>
                  </div>
                  <div className="course-badge">
                    <span className="icon-star"></span>
                    <span>4.8</span>
                  </div>
                </div>
                
                <div className="course-content">
                  <h3 className="course-title">{course.title}</h3>
                  <p className="course-description">{course.description}</p>
                  
                  <div className="course-meta">
                    <div className="meta-item">
                      <span className="icon-clock"></span>
                      <span>{course.duration}</span>
                    </div>
                    <div className="meta-item">
                      <span className="icon-flag"></span>
                      <span>{course.level}</span>
                    </div>
                    <div className="meta-item">
                      <span className="icon-users"></span>
                      <span>{course.students} o'quvchi</span>
                    </div>
                  </div>
                </div>
                
                <div className="course-footer">
                  <button className="btn-course">
                    Batafsil
                    <span className="icon-arrow-right"></span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <div className="cta-text">
              <h2 className="cta-title">
                IT karyerangizni <span className="highlight">bugun</span> boshlang
              </h2>
              <p className="cta-description">
                Professional o'qituvchilar, zamonavii dastur va kafolatlangan natijalar
              </p>
            </div>
            <button className="btn-cta">
              <span className="icon-book"></span>
              Bepul konsultatsiya
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
