import React from 'react';

const AboutSection = () => {
  return (
    <section id="about" className="about-section">
      <h2 className="section-title">ABOUT</h2>
      <p className="about-description">
        I DESIGN CLEAN, CENTERED INTERFACES THAT COMBINE FUNCTIONALITY WITH AESTHETIC SIMPLICITY.
      </p>
      
      <div className="stats-container">
        <div className="stat-item">
          <div className="stat-number">3+</div>
          <div className="stat-label">Years of Experience</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">3+</div>
          <div className="stat-label">Projects Completed</div>
        </div>
        <div className="stat-item2">
          <div className="stat-number">3rd Year</div>
          <div className="stat-label">BSCS Student</div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;