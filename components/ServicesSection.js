import React from 'react';

const ServicesSection = () => {
  return (
    <section id="services" className="services-section">
      <h2 className="services-title">SERVICES</h2>
      
      <div className="services-content">
        <div className="services-intro">
          <h3>Design, Development and Content.</h3>
          <p>Let's bring your brand to life with standard web design and compelling content.</p>
          <a href="#contact" className="services-link">See more...</a>
        </div>
        
        <div className="services-list">
          <article className="service-item">
            <div className="service-header">
              <span className="service-number">01</span>
              <h4 className="service-name">Web Design</h4>
            </div>
            <p className="service-description">
              I design intuitive, user-centered interfaces using Figma from wireframes to high-fidelity mockups.
            </p>
          </article>
          
          <article className="service-item">
            <div className="service-header">
              <span className="service-number">02</span>
              <h4 className="service-name">WebFlow Development</h4>
            </div>
            <p className="service-description">
              Boost your digital presence with professional web design and engaging content tailored to our brand. Let me help you stand out online with strategic web design and impactful content.
            </p>
          </article>
          
          <article className="service-item">
            <div className="service-header">
              <span className="service-number">03</span>
              <h4 className="service-name">Front-End Development</h4>
            </div>
            <p className="service-description">
              I design intuitive, user-centered interfaces using figma from wireframes to high-fidelity mockups. Visually stunning and user-friendly websites that drive results.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;