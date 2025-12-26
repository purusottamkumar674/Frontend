import React from 'react';

const FoundersSection = () => {
  const founders = [
    {
      name: "Arvind Jha",
      designation: "Founder & Tech Veteran",
      description: "IIT Alumni, Team Mentor with extensive experience in leading companies like Apple, Adobe; Ensures high-quality project delivery.",
      medal: "35+ Years of Excellence"
    },
    {
      name: "Kartik Jha",
      designation: "Founder & Operations Head",
      description: "Cloud & DevOps Specialist with hands-on expertise across leading cloud platforms—AWS, Azure, and GCP—and a strong command of tools like Kubernetes, Terraform, Ansible, Jenkins, Prometheus, and Grafana. I bring proven experience in SaaS product development and healthcare startups, with a core focus on cloud optimization, infrastructure automation, and streamlining complex IT/ITES workflows to ensure smooth, scalable, and efficient project delivery.",
      medal: "5+ Years of Excellence"
    }
  ];

  return (
    <section className="founders-section">
      <button>Meet Our Founders</button>
      <h1>Founders of MithilaStack</h1>
      <p>Building a vibrant tech ecosystem in the heart of Mithila</p>
      <div className="founders-container">
        {founders.map((founder, index) => (
          <React.Fragment key={index}>
            <div className="founder-card">
              <img src="https://via.placeholder.com/400x250" alt="Founder" />
              <div className="medal-card">🏅 {founder.medal}</div>
            </div>
            <div className="founder-card">
              <h2>{founder.name}</h2>
              <div className="designation">{founder.designation}</div>
              <p>{founder.description}</p>
              <div className="social-icons">
                <a href="#"><i className="fab fa-linkedin"></i></a>
                <a href="#"><i className="fab fa-twitter"></i></a>
                <a href="#"><i className="fab fa-github"></i></a>
              </div>
            </div>
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};

export default FoundersSection;