import React, { useEffect, useRef } from 'react';

const ServicesSection = () => {
  const serviceTrackRef = useRef(null);
  const serviceIndexRef = useRef(0);

  useEffect(() => {
    const slideServiceCards = () => {
      const cards = document.querySelectorAll(".service-card");
      if (cards.length > 0) {
        const cardWidth = cards[0].offsetWidth + 20;
        serviceIndexRef.current++;
        if (serviceIndexRef.current > cards.length - 3) {
          serviceIndexRef.current = 0;
        }
        if (serviceTrackRef.current) {
          serviceTrackRef.current.style.transform = `translateX(${-serviceIndexRef.current * cardWidth}px)`;
        }
      }
    };

    const interval = setInterval(slideServiceCards, 3000);
    return () => clearInterval(interval);
  }, []);

  const services = [
    {
      icon: "https://cdn-icons-png.flaticon.com/512/2721/2721295.png",
      title: "Full Stack Development",
      description: "We build scalable web and mobile applications tailored to your business needs.",
      features: ["Frontend & Backend", "Database Integration", "API Development", "Cloud Ready Apps"]
    },
    {
      icon: "https://cdn-icons-png.flaticon.com/512/1087/1087840.png",
      title: "DevOps as a Service",
      description: "Our DevOps solutions streamline deployment pipelines and reduce downtime.",
      features: ["CI/CD Integration", "Automation Tools", "Monitoring & Alerts", "Scalable Infra"]
    },
    {
      icon: "https://cdn-icons-png.flaticon.com/512/3208/3208711.png",
      title: "Digital Transformation",
      description: "Helping enterprises embrace digital technologies to stay ahead in the market.",
      features: ["AI & ML Integration", "Process Automation", "Cloud Migration", "Agile Frameworks"]
    },
    {
      icon: "https://cdn-icons-png.flaticon.com/512/4257/4257483.png",
      title: "Mobile App Solutions",
      description: "End-to-end iOS & Android solutions to engage your customers effectively.",
      features: ["Native Apps", "Cross Platform", "App Store Deployment", "Support & Updates"]
    },
    {
      icon: "https://cdn-icons-png.flaticon.com/512/1907/1907938.png",
      title: "Cloud Services",
      description: "Secure cloud infrastructure and managed hosting for enterprises.",
      features: ["AWS & Azure", "Cloud Migration", "Backup Solutions", "24/7 Support"]
    },
    {
      icon: "https://cdn-icons-png.flaticon.com/512/992/992651.png",
      title: "Cybersecurity",
      description: "Comprehensive security solutions to protect data and applications.",
      features: ["Data Protection", "Network Security", "Threat Analysis", "24/7 Monitoring"]
    }
  ];

  return (
    <section className="service-wrapper">
      <button className="service-main-btn">Our Services</button>
      <h1>Startup Solutions Portfolio</h1>
      <p>We provide innovative solutions to help startups grow, scale, and transform digitally.</p>
      <div className="service-carousel-container">
        <div className="service-carousel-track" ref={serviceTrackRef}>
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-card-header">
                <img src={service.icon} alt="Icon" />
                <h3>{service.title}</h3>
              </div>
              <p>{service.description}</p>
              <ul>
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex}>{feature}</li>
                ))}
              </ul>
              <button className="service-learn-btn">Learn More</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;