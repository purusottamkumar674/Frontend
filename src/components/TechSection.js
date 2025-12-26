import React from 'react';

const TechSection = () => {
  const cards = [
    {
      title: "Cloud Infrastructure",
      description: "Scalable and secure cloud solutions for enterprises.",
      features: ["High Availability", "Cost Efficiency", "Data Security", "Performance Monitoring"]
    },
    {
      title: "Mobile App Development",
      description: "Innovative apps for iOS and Android platforms.",
      features: ["User-Friendly UI", "Cross-Platform Support", "Secure Architecture", "Fast Deployment"]
    },
    {
      title: "Full Stack Development",
      description: "Robust web solutions with modern frameworks.",
      features: ["Frontend & Backend", "Database Integration", "API Development", "Scalable Solutions"]
    }
  ];

  return (
    <section className="tech-section">
      <h2>Cutting-Edge Technologies</h2>
      <p>Empowering businesses with modern digital solutions to stay ahead of the curve.</p>
      <div className="cards">
        {cards.map((card, index) => (
          <div key={index} className="card">
            <div className="card-content">
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <ul>
                {card.features.map((feature, featureIndex) => (
                  <li key={featureIndex}>{feature}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TechSection;