import React from 'react';

const JourneySection = () => {
  const stats = [
    { number: "5+", label: "Countries", desc: "Global Reach" },
    { number: "20+", label: "Jobs", desc: "Local Impact" },
    { number: "50+", label: "Projects", desc: "Innovation" },
    { number: "95%", label: "Success", desc: "Excellence" }
  ];

  return (
    <section className="journey-section">
      <div className="content-wrapper">
        <div className="left-content">
          <h1 className="section-title">Join Our Journey</h1>
          <p className="section-description">
            Be part of a transformative movement that's putting Mithila on the global tech map. 
            Together, we can build something extraordinary.
          </p>
          <button className="journey-button">
            <span className="button-text">Start your journey</span>
            <span className="rocket-icon"><i className="fas fa-rocket"></i></span>
          </button>
        </div>
        <div className="right-content">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <h2 className="stat-number">{stat.number}</h2>
                <p className="stat-label">{stat.label}</p>
                <p className="stat-desc">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default JourneySection;