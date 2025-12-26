import React, { useEffect, useState } from 'react';

const CommunitySection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    { 
      src: "https://placehold.co/1200x600/1e40af/ffffff?text=Community+Event+1", 
      name: "Networking Session", 
      button: "View Details" 
    },
    { 
      src: "https://placehold.co/1200x600/3b82f6/ffffff?text=Workshop+in+Progress", 
      name: "Code Workshop", 
      button: "See More" 
    },
    { 
      src: "https://placehold.co/1200x600/60a5fa/ffffff?text=Collaborative+Project", 
      name: "Project Showcase", 
      button: "Discover" 
    }
  ];

  const communityCards = [
    {
      icon: "🎓",
      class: "orange",
      title: "Learning Environment",
      description: "Access resources and knowledge sharing. Our platform is designed to make learning collaborative and enjoyable."
    },
    {
      icon: "🤝",
      class: "green",
      title: "Collaborative Projects",
      description: "Find teammates for projects, work together seamlessly, and build your portfolio with real-world applications."
    },
    {
      icon: "💼",
      class: "blue",
      title: "Professional Network",
      description: "Connect with peers and mentors to advance your career. Expand your network and open new opportunities."
    },
    {
      icon: "❤️",
      class: "amber",
      title: "Community Support",
      description: "Get help when you need it. Our community is always ready to support you through challenges and celebrate your successes."
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [slides.length]);

  const moveToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <>
      <section className="community-hero">
        <h1>Join Our Community</h1>
        <p>Join a thriving community of learners and professionals. Together, we create, learn, and grow.</p>
      </section>
      
      <section className="community-slider-container">
        <div className="community-slider" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
          {slides.map((slide, index) => (
            <div key={index} className="community-slide">
              <img src={slide.src} alt={slide.name} />
              <div className="community-slide-content">
                <button>{slide.button}</button>
                <h4>{slide.name}</h4>
              </div>
            </div>
          ))}
        </div>
        <div className="community-dots">
          {slides.map((_, index) => (
            <span
              key={index}
              className={index === currentSlide ? 'active' : ''}
              onClick={() => moveToSlide(index)}
            ></span>
          ))}
        </div>
      </section>
      
      <section className="community-cards">
        <div className="community-cards-grid">
          {communityCards.map((card, index) => (
            <div key={index} className="community-card">
              <div className={`community-card-icon ${card.class}`}>{card.icon}</div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </div>
          ))}
        </div>
      </section>
      
      <section className="community-cta">
        <h1 style={{ color: '#0056b3' }}>Explore our community.</h1>
        <button>
          <span>⭐</span> Explore Now ➝
        </button>
      </section>
    </>
  );
};

export default CommunitySection;