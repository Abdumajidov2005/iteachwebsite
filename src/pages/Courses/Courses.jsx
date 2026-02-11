import React from 'react';
import './Courses.css';

const Courses = () => {
  const courses = [
    {
      id: 1,
      title: 'Web Development',
      description: 'Frontend va Backend dasturlash asoslari',
      duration: '6 oy',
      level: 'Boshlang\'ich',
      price: '1,200,000 so\'m',
      icon: '🌐',
      topics: ['HTML/CSS', 'JavaScript', 'React', 'Node.js', 'MongoDB'],
      rating: 4.8,
      students: 150
    },
    {
      id: 2,
      title: 'Mobile Development',
      description: 'React Native va Flutter bilan mobil ilovalar',
      duration: '5 oy',
      level: 'O\'rta',
      price: '1,500,000 so\'m',
      icon: '📱',
      topics: ['React Native', 'Flutter', 'Firebase', 'API Integration'],
      rating: 4.7,
      students: 120
    },
    {
      id: 3,
      title: 'AI & Machine Learning',
      description: 'Sun\'iy intellekt va mashina o\'rganishi',
      duration: '8 oy',
      level: 'O\'rta',
      price: '2,000,000 so\'m',
      icon: '🤖',
      topics: ['Python', 'TensorFlow', 'Neural Networks', 'Data Science'],
      rating: 4.9,
      students: 80
    },
    {
      id: 4,
      title: 'Cyber Security',
      description: 'Kiber xavfsizlik va etik xakerlik',
      duration: '4 oy',
      level: 'O\'rta',
      price: '1,800,000 so\'m',
      icon: '🔒',
      topics: ['Network Security', 'Ethical Hacking', 'Cryptography', 'Security Tools'],
      rating: 4.6,
      students: 95
    },
    {
      id: 5,
      title: 'Data Science',
      description: 'Data analizi va vizualizatsiya',
      duration: '6 oy',
      level: 'Boshlang\'ich',
      price: '1,400,000 so\'m',
      icon: '📊',
      topics: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Statistics'],
      rating: 4.7,
      students: 110
    },
    {
      id: 6,
      title: 'DevOps Engineering',
      description: 'Cloud va CI/CD pipeline\'lar',
      duration: '5 oy',
      level: 'O\'rta',
      price: '1,600,000 so\'m',
      icon: '⚙️',
      topics: ['Docker', 'Kubernetes', 'AWS', 'Jenkins', 'GitOps'],
      rating: 4.8,
      students: 75
    }
  ];

  return (
    <div className="courses">
      <div className="courses-header">
        <h1 className="page-title">Kurslar</h1>
        <p className="page-subtitle">IT sohasidagi eng so\'ngi va talabga ega kurslar</p>
      </div>

      <div className="filters">
        <div className="filter-group">
          <select className="filter-select">
            <option>Barcha kurslar</option>
            <option>Web Development</option>
            <option>Mobile Development</option>
            <option>AI & Machine Learning</option>
            <option>Cyber Security</option>
            <option>Data Science</option>
            <option>DevOps</option>
          </select>
        </div>
        <div className="filter-group">
          <select className="filter-select">
            <option>Barcha darajalar</option>
            <option>Boshlang'ich</option>
            <option>O'rta</option>
            <option>Advanced</option>
          </select>
        </div>
        <div className="filter-group">
          <select className="filter-select">
            <option>Eng mashhur</option>
            <option>Eng arzon</option>
            <option>Eng qimmat</option>
            <option>Eng qisqa</option>
            <option>Eng uzoq</option>
          </select>
        </div>
      </div>

      <div className="courses-grid">
        {courses.map(course => (
          <div key={course.id} className="course-card">
            <div className="course-header">
              <div className="course-icon">{course.icon}</div>
              <div className="course-info">
                <h3 className="course-title">{course.title}</h3>
                <p className="course-description">{course.description}</p>
              </div>
            </div>
            
            <div className="course-details">
              <div className="course-meta">
                <span className="duration">⏱️ {course.duration}</span>
                <span className="level">📚 {course.level}</span>
              </div>
              
              <div className="course-stats">
                <div className="rating">
                  <span className="stars">⭐ {course.rating}</span>
                  <span className="students">👥 {course.students} o'quvchi</span>
                </div>
              </div>
              
              <div className="course-topics">
                <h4>Kurs dasturi:</h4>
                <div className="topics-list">
                  {course.topics.map((topic, index) => (
                    <span key={index} className="topic-tag">{topic}</span>
                  ))}
                </div>
              </div>
              
              <div className="course-footer">
                <div className="price">{course.price}</div>
                <button className="btn-enroll">Kursga yozilish</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Courses;
