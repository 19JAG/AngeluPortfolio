import React from 'react';

const NavigationHeader = () => {
  return (
    <header className="navigation-header">
      <nav className="nav-menu" role="navigation">
        <a href="#home" className="nav-item" role="menuitem">Home</a>
        <a href="#about" className="nav-item" role="menuitem">About</a>
        <a href="#skills" className="nav-item" role="menuitem">Skills</a>
        <a href="#services" className="nav-item" role="menuitem">Services</a>
        <a href="#contact" className="nav-item" role="menuitem">Contact</a>
      </nav>
    </header>
  );
};

export default NavigationHeader;