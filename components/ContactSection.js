import React from 'react';
import Image from 'next/image';

const ContactSection = () => {
  return (
    <div className="contact-section">
      <h2 className="contact-title">CONTACT ME!</h2>
      
      <div className="contact-item">
        <Image src="/photo/email.jpg" alt="Email icon" className="contact-icon" width={52} height={52} />
        <span className="contact-text">gasconjoemartangelu@gmail.com</span>
      </div>
      
      <div className="contact-item2">
        <Image src="/photo/phone.jpg" alt="Phone icon" className="contact-icon2" width={52} height={52} />
        <span className="contact-text">+63 9109091474</span>
      </div>
      
      <div className="contact-item3">
        <Image src="/photo/fb.jpg" alt="Social media icon" className="contact-icon3" width={52} height={52} />
        <span className="contact-text">JOEMART ANGELU GASCON</span>
      </div>
      
      <a href="mailto:gasconjoemartangelu@gmail.com" className="contact-button">Let's Chat</a>
    </div>
  );
};

export default ContactSection;