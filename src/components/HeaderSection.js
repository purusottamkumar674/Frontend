import React, { useEffect, useState } from 'react';

const HeaderSection = () => {
  const [currentColorIndex, setCurrentColorIndex] = useState(0);

  useEffect(() => {
    const colors = ['#ff595e', '#ffca3a', '#8ac926', '#1982c4'];
    const interval = setInterval(() => {
      setCurrentColorIndex((prevIndex) => (prevIndex + 1) % colors.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const getColor = (index) => {
    const colors = ['#ff595e', '#ffca3a', '#8ac926', '#1982c4'];
    return colors[(currentColorIndex + index) % colors.length];
  };

  return (
    <section className="header-section">
      <div className="container-fluid">
        <div className="row g-5">
          <div className="col-lg-6">
            <div className="azure-btn-container">
              <button className="azure-btn">Trusted by Microsoft Azure</button>
            </div>
            <h1 className="hero-text-big">
              Transforming the future<br />of IT and skill development.
            </h1>
            <h1 className="hero-text-colored">
              <span style={{ color: getColor(0) }}>Our</span>{' '}
              <span style={{ color: getColor(1) }}>mission</span>{' '}
              <span style={{ color: getColor(2) }}>is</span>{' '}
              <span style={{ color: getColor(3) }}>clear.</span>
            </h1>
            <div className="animated-line"></div>
            <p className="mb-4">
              We empower individuals with cutting-edge skills and practical experience, bridging the gap between talent and opportunity. We aim to build a global community of skilled professionals.
            </p>
            <div className="d-flex gap-3 mb-4">
              <button className="btn-arrow">
                Explore <i className="fas fa-arrow-right"></i>
              </button>
              <button className="btn-text">
                Join Us
              </button>
            </div>
            <div className="d-flex align-items-center mb-4">
              <div className="client-images me-3">
                <img src="https://placehold.co/40x40/5d93e8/ffffff" alt="Client 1" />
                <img src="https://placehold.co/40x40/8ac926/ffffff" alt="Client 2" />
                <img src="https://placehold.co/40x40/ffca3a/ffffff" alt="Client 3" />
                <img src="https://placehold.co/40x40/ff595e/ffffff" alt="Client 4" />
                <img src="https://placehold.co/40x40/1982c4/ffffff" alt="Client 5" />
              </div>
              <p className="mb-0"><strong>10+ Startup Clients Worldwide</strong></p>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="right-section">
              <div className="row g-3">
                <div className="col-md-6">
                  <div className="feature-box">
                    <div className="d-flex align-items-center mb-2">
                      <i className="fas fa-check-circle icon me-2"></i>
                      <h5>IT Job Creation</h5>
                    </div>
                    <p>Our programs are designed to create a direct pipeline of skilled professionals for high-demand IT roles, contributing to local and global job markets.</p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="feature-box">
                    <div className="d-flex align-items-center mb-2">
                      <i className="fas fa-check-circle icon me-2"></i>
                      <h5>Skill Development</h5>
                    </div>
                    <p>We offer comprehensive training modules that focus on the latest technologies and industry best practices, ensuring our students are job-ready from day one.</p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="feature-box">
                    <div className="d-flex align-items-center mb-2">
                      <i className="fas fa-check-circle icon me-2"></i>
                      <h5>Hands-on Internship</h5>
                    </div>
                    <p>Our immersive internship programs provide real-world experience, allowing students to work on live projects and collaborate with industry experts to refine their skills.</p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="feature-box">
                    <div className="d-flex align-items-center mb-2">
                      <i className="fas fa-check-circle icon me-2"></i>
                      <h5>Reversing Migration</h5>
                    </div>
                    <p>By building a strong tech ecosystem, we aim to provide high-quality opportunities within local communities, helping to reverse the trend of professionals moving away for work.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeaderSection;