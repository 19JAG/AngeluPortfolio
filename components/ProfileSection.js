import React from 'react';
import Image from 'next/image';

const ProfileSection = () => {
  return (
    <section className="profile-section">
      <div className="profile-content">
        <h2 className="profile-name">ANGELU GASCON</h2>
        <p className="profile-quote">
          " I SPECIALIZED IN CREATING IMPACTFUL IMPRESSIONS."
        </p>
        <Image 
          src="/photo/images.jpg" 
          alt="Design work showcase and creative process visualization" 
          className="profile-image-large" 
          width={600} 
          height={400} 
        />
        <div className="skills-tags">
          <span className="skill-tag">UI|UX DESIGNER</span>
          <span className="skill-tag">USER EXPERIENCE</span>
          <span className="skill-tag">WEB DESIGNER</span>
          <span className="skill-tag">FRONTEND DEVELOPER</span>
        </div>
      </div>
    </section>
  );
};

export default ProfileSection;