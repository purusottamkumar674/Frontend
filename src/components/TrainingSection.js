import React, { useEffect, useState, useRef } from 'react';

const TrainingSection = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const cardsWrapperRef = useRef(null);
  const slideIntervalRef = useRef(null);

  const courses = [
    {
      name: "Full Stack Development",
      price: "₹12,999",
      description: "Master front-end and back-end technologies to build complete web applications from scratch.",
      duration: "8 Weeks Duration",
      hours: "60+ Hours Training",
      mentors: "5 Industry Mentors",
      certificate: "Completion Certificate",
      mode: "Hybrid Learning Mode",
      tags: ["HTML/CSS", "JavaScript", "React", "Node.js", "MongoDB"],
      popular: true
    },
    {
      name: "Data Science & Analytics",
      price: "₹14,999",
      description: "Learn data manipulation, visualization, and machine learning techniques for data-driven decisions.",
      duration: "10 Weeks Duration",
      hours: "80+ Hours Training",
      mentors: "4 Industry Mentors",
      certificate: "Completion Certificate",
      mode: "Hybrid Learning Mode",
      tags: ["Python", "R", "SQL", "Tableau", "ML"]
    },
    {
      name: "Cloud & DevOps",
      price: "₹16,999",
      description: "Master cloud infrastructure, CI/CD pipelines, and automation tools for modern software delivery.",
      duration: "12 Weeks Duration",
      hours: "100+ Hours Training",
      mentors: "6 Industry Mentors",
      certificate: "Completion Certificate",
      mode: "Hybrid Learning Mode",
      tags: ["AWS", "Docker", "Kubernetes", "Jenkins", "Terraform"],
      new: true
    },
    {
      name: "Cyber Security",
      price: "₹13,999",
      description: "Learn to protect systems, networks, and programs from digital attacks and vulnerabilities.",
      duration: "8 Weeks Duration",
      hours: "70+ Hours Training",
      mentors: "4 Industry Mentors",
      certificate: "Completion Certificate",
      mode: "Hybrid Learning Mode",
      tags: ["Ethical Hacking", "Network Security", "Cryptography", "Pen Testing"]
    },
    {
      name: "AI & Machine Learning",
      price: "₹17,999",
      description: "Build intelligent systems using machine learning algorithms and artificial intelligence concepts.",
      duration: "12 Weeks Duration",
      hours: "90+ Hours Training",
      mentors: "5 Industry Mentors",
      certificate: "Completion Certificate",
      mode: "Hybrid Learning Mode",
      tags: ["Python", "TensorFlow", "Neural Networks", "NLP"],
      trending: true
    },
    {
      name: "Mobile App Development",
      price: "₹14,499",
      description: "Create cross-platform mobile applications using modern frameworks and development tools.",
      duration: "9 Weeks Duration",
      hours: "75+ Hours Training",
      mentors: "4 Industry Mentors",
      certificate: "Completion Certificate",
      mode: "Hybrid Learning Mode",
      tags: ["Flutter", "React Native", "Dart", "Firebase"]
    }
  ];

  const cardsPerView = window.innerWidth < 768 ? 1 : window.innerWidth < 992 ? 2 : 3;
  const totalSlides = Math.ceil(courses.length / cardsPerView);

  useEffect(() => {
    const startAutoSliding = () => {
      slideIntervalRef.current = setInterval(() => {
        setCurrentSlideIndex(prev => (prev + 1) % totalSlides);
      }, 3000);
    };

    startAutoSliding();

    return () => {
      if (slideIntervalRef.current) {
        clearInterval(slideIntervalRef.current);
      }
    };
  }, [totalSlides]);

  useEffect(() => {
    if (cardsWrapperRef.current) {
      const cardWidth = document.querySelector('.course-card')?.offsetWidth + 30 || 330;
      const translateX = -currentSlideIndex * cardWidth * cardsPerView;
      cardsWrapperRef.current.style.transform = `translateX(${translateX}px)`;
    }
  }, [currentSlideIndex, cardsPerView]);

  const handleDotClick = (index) => {
    setCurrentSlideIndex(index);
    if (slideIntervalRef.current) {
      clearInterval(slideIntervalRef.current);
    }
  };

  return (
    <section className="training-section">
      <div className="section-header">
        <h1 className="section-title">
          <span className="title-part-1">Summer Training</span>
          <span className="title-part-2">Opportunities</span>
        </h1>
        <button className="view-all-btn">View All</button>
      </div>
      <div className="cards-container">
        <div className="cards-wrapper" ref={cardsWrapperRef}>
          {courses.map((course, index) => (
            <div key={index} className="course-card">
              {course.popular && <div className="card-tag">Popular</div>}
              {course.new && <div className="card-tag">New</div>}
              {course.trending && <div className="card-tag">Trending</div>}
              <div className="card-content">
                <h2 className="course-name">{course.name}</h2>
                <p className="course-price">{course.price}</p>
                <p className="course-description">{course.description}</p>
                <div className="course-details">
                  <div className="detail-item"><i className="far fa-clock"></i><span>{course.duration}</span></div>
                  <div className="detail-item"><i className="fas fa-chalkboard-teacher"></i><span>{course.hours}</span></div>
                  <div className="detail-item"><i className="fas fa-user-tie"></i><span>{course.mentors}</span></div>
                  <div className="detail-item"><i className="fas fa-certificate"></i><span>{course.certificate}</span></div>
                  <div className="detail-item"><i className="fas fa-laptop-house"></i><span>{course.mode}</span></div>
                </div>
                <div className="tech-tags">
                  {course.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="tech-tag">{tag}</span>
                  ))}
                </div>
                <div className="card-actions">
                  <button className="view-details-btn">View Details</button>
                  <button className="enroll-btn">
                    <i className="fas fa-bolt"></i>
                    <span>Enroll Now</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="navigation-dots">
        {Array.from({ length: totalSlides }).map((_, index) => (
          <div
            key={index}
            className={`dot ${index === Math.floor(currentSlideIndex / cardsPerView) ? 'active' : ''}`}
            onClick={() => handleDotClick(index * cardsPerView)}
          ></div>
        ))}
      </div>
    </section>
  );
};

export default TrainingSection;