import React from 'react';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import ProfileSection from '../components/ProfileSection';
import SkillsSection from '../components/SkillsSection';
import ServicesSection from '../components/ServicesSection';
import FooterSection from '../components/FooterSection';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ProfileSection />
      <SkillsSection />
      <ServicesSection />
      <FooterSection />
    </main>
  );
}