import React, { useEffect, useState } from 'react';

const MithilaStory = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const images = document.querySelectorAll('.slider-image');
    let currentIndex = 0;

    const showNextImage = () => {
      images[currentIndex]?.classList.remove('active');
      currentIndex = (currentIndex + 1) % images.length;
      images[currentIndex]?.classList.add('active');
      setCurrentImageIndex(currentIndex);
    };

    const interval = setInterval(showNextImage, 4000);
    return () => clearInterval(interval);
  }, []);

  const images = [
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1568992687947-868a62a9f521?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80"
  ];

  return (
    <section className="mithila-section">
      <div className="section-header">
        <button style={{
          display: 'block',
          margin: '20px auto',
          padding: '12px 30px',
          backgroundColor: '#ffd60a',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          fontSize: '18px',
          cursor: 'pointer'
        }}>
          Our Story
        </button>
        <h1 style={{
          textAlign: 'center',
          color: '#fad312',
          fontSize: '5vw',
          fontWeight: 'bold',
          margin: '20px 0'
        }}>
          The MithilaStack Story
        </h1>
        <p className="section-description">Building a vibrant tech ecosystem in the heart of Mithila</p>
        <button style={{
          display: 'block',
          margin: '10px auto',
          padding: '1vw 2vw',
          fontSize: '2vw',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          backgroundColor: '#fad312'
        }}>
          Explore more about us <i className="fas fa-arrow-right"></i>
        </button>
        <br />
      </div>
      <div className="content-wrapper">
        <div className="slider-container">
          <div className="image-slider">
            {images.map((image, index) => (
              <img
                key={index}
                src={image}
                className={`slider-image ${index === currentImageIndex ? 'active' : ''}`}
                alt={`Tech Team ${index + 1}`}
              />
            ))}
            <div className="stats-box">
              <div className="medal"><i className="fas fa-medal"></i></div>
              <div className="stats-number">5+</div>
              <div className="stats-label">Years of Excellence</div>
            </div>
          </div>
        </div>
        <div className="vision-container">
          <h2 className="vision-title">Our Vision</h2>
          <p className="vision-text">
            To create a world-class tech hub in Mithila, combining traditional values with modern innovation. 
            We're building more than just a company - we're nurturing a tech ecosystem that empowers local talent and serves global clients.
          </p>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-icon"><i className="fas fa-users"></i></div>
              <div className="stat-content">
                <h3>20+</h3>
                <p>Team Members</p>
              </div>
            </div>
            <div className="stat-item">
              <div className="stat-icon"><i className="fas fa-handshake"></i></div>
              <div className="stat-content">
                <h3>95%</h3>
                <p>Client Retention</p>
              </div>
            </div>
          </div>
          <div className="divider"></div>
          <div className="social-icons">
            <a href="#" className="social-icon"><i className="fab fa-facebook-f"></i></a>
            <a href="#" className="social-icon"><i className="fab fa-twitter"></i></a>
            <a href="#" className="social-icon"><i className="fab fa-linkedin-in"></i></a>
            <a href="#" className="social-icon"><i className="fab fa-instagram"></i></a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MithilaStory;