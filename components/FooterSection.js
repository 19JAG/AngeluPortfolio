import React from 'react';
import Image from 'next/image';
import ContactSection from './ContactSection';

const FooterSection = () => {
  return (
    <footer id="contact" className="footer-section">
      <Image 
        src="/photo/angelu.jpg" 
        alt="Angelu Gascon profile" 
        className="footer-profile-image" 
        width={136} 
        height={134}
      />
      <p className="footer-name">JOEMART ANGELU GASCON</p>
      <p className="footer-title">UI|UX DESIGNER</p>
      
      <ContactSection />
    </footer>
  );
};

export default FooterSection;