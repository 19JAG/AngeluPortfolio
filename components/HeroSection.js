import React from 'react';
import Image from 'next/image';
import NavigationHeader from './NavigationHeader';

const HeroSection = () => {
  return (
    <section className="hero-section">
      <NavigationHeader />
      
      <Image 
        src="/photo/angelu.jpg" 
        alt="Angelu Gascon professional headshot" 
        className="profile-image" 
        width={430} 
        height={424} 
        priority
      />
      
      <div className="hero-content">
        <p className="hero-label">I AM</p>
        <h1 className="hero-name">Angelu</h1>
        <p className="hero-title">UI/UX DESIGNER</p>
        <a href="" className="cta-button">
          Let's get started
        </a>
      </div>
    </section>
  );
};

export default HeroSection;