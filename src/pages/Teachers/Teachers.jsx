import React from 'react';
import './Teachers.css';

const Teachers = () => {
  const teachers = [
    {
      name: 'Ali Karimov',
      position: 'Full Stack Developer',
      experience: '10+ yil',
      courses: ['Web Development', 'React'],
      rating: 4.9,
      students: 200,
      image: '👨‍💻'
    },
    {
      name: 'Dilora Ahmedova',
      position: 'Frontend Expert',
      experience: '8+ yil',
      courses: ['HTML/CSS', 'JavaScript', 'React'],
      rating: 4.8,
      students: 150,
      image: '👩‍💻'
    },
    {
      name: 'Bekzod Toshov',
      position: 'Backend Developer',
      experience: '12+ yil',
      courses: ['Node.js', 'Python', 'Database'],
      rating: 4.9,
      students: 180,
      image: '👨‍🏫'
    },
    {
      name: 'Nodira Saidova',
      position: 'Mobile Developer',
      experience: '6+ yil',
      courses: ['React Native', 'Flutter'],
      rating: 4.7,
      students: 120,
      image: '👩‍🎓'
    }
  ];

  return (
    <div className="teachers">
      <div className="teachers-hero">
        <h1 className="page-title">O'qituvchilar</h1>
        <p className="page-subtitle">Tajribali va professionallar jamoasi</p>
      </div>

      <div className="teachers-grid">
        {teachers.map((teacher, index) => (
          <div key={index} className="teacher-card">
            <div className="teacher-avatar">
              <span className="avatar-icon">{teacher.image}</span>
            </div>
            <h3 className="teacher-name">{teacher.name}</h3>
            <p className="teacher-position">{teacher.position}</p>
            <div className="teacher-stats">
              <span className="experience">📅 {teacher.experience}</span>
              <span className="rating">⭐ {teacher.rating}</span>
              <span className="students">👥 {teacher.students} o'quvchi</span>
            </div>
            <div className="teacher-courses">
              <h4>Kurslar:</h4>
              <div className="courses-list">
                {teacher.courses.map((course, idx) => (
                  <span key={idx} className="course-tag">{course}</span>
                ))}
              </div>
            </div>
            <button className="btn-contact">Aloqa</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Teachers;
