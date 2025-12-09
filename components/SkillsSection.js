import React from 'react';
import Image from 'next/image';

const SkillsSection = () => {
  return (
    <section id="skills" className="skills-section">
      <h2 className="skills-title">SKILLS</h2>
      
      <h3 className="design-tools-title">DESIGN TOOLS</h3>
      <p className="tools-description">
        Tools i use to craft modern, user-friendly interfaces — from wireframes to high-fidelity designs.
      </p>
      
      <div className="tools-grid">
        <div className="tool-item">
          <Image src="/photo/figma.jpg" alt="Figma design tool" width={180} height={180} />
        </div>
        <div className="tool-item">
          <Image src="/photo/canva.jpg" alt="Canva design platform" width={180} height={180} />
        </div>
        <div className="tool-item">
          <Image src="/photo/html.jpg" alt="HTML5 technology" width={180} height={180} />
        </div>
        <div className="tool-item">
          <Image src="/photo/css.jpg" alt="CSS3 styling" width={180} height={180} />
        </div>
        <div className="tool-item">
          <Image src="/photo/js.jpg" alt="JavaScript programming" width={180} height={180} />
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;