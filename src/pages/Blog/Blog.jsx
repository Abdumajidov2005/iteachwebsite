import React from 'react';
import './Blog.css';

const Blog = () => {
  const posts = [
    {
      title: 'Web Development 2025 trendlari',
      excerpt: 'Zamonaviy web developmentda qanday yangiliklar bor? Yangi frameworklar va texnologiyalar...',
      date: '2025-02-01',
      author: 'Ali Karimov',
      category: 'Web Development',
      image: '🌐'
    },
    {
      title: 'AI va Machine Learning asoslari',
      excerpt: 'Sun\'iy intellektning kelajagi va bugungi kundagi imkoniyatlari...',
      date: '2025-01-28',
      author: 'Dilora Ahmedova',
      category: 'AI',
      image: '🤖'
    },
    {
      title: 'Mobile Development uchun eng yaxshi frameworklar',
      excerpt: 'React Native vs Flutter: qaysi biri tanlash kerak? Qiyosiy tahlil...',
      date: '2025-01-25',
      author: 'Bekzod Toshov',
      category: 'Mobile',
      image: '📱'
    }
  ];

  return (
    <div className="blog">
      <div className="blog-hero">
        <h1 className="page-title">Blog</h1>
        <p className="page-subtitle">IT dunyosidagi so\'nggi yangiliklar va maqolalar</p>
      </div>

      <div className="blog-grid">
        {posts.map((post, index) => (
          <article key={index} className="blog-card">
            <div className="blog-image">
              <span className="blog-icon">{post.image}</span>
            </div>
            <div className="blog-content">
              <div className="blog-meta">
                <span className="category">{post.category}</span>
                <span className="date">{post.date}</span>
              </div>
              <h3 className="blog-title">{post.title}</h3>
              <p className="blog-excerpt">{post.excerpt}</p>
              <div className="blog-author">
                <span>👤 {post.author}</span>
              </div>
              <button className="btn-read-more">Batafsil</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Blog;
