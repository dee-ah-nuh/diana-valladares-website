import React, { useState } from 'react';
import Navigation from './Navigation';
import HeroSection from './HeroSection';
import ExperienceSection from './ExperienceSection';
import ProjectsSection from './ProjectsSection';
import SkillsSection from './SkillsSection';
import CertificationsSection from './CertificationsSection';
import Footer from './Footer';
import EasterEgg from './EasterEgg';
import DotGridBackground from './DotGridBackground';
import ParticleBackground from './ParticleBackground';

export default function Portfolio() {
  const [showEasterEgg, setShowEasterEgg] = useState(false);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <DotGridBackground />
      <ParticleBackground />
      <Navigation onEasterEggTrigger={() => setShowEasterEgg(true)} />
      <HeroSection />
      <ExperienceSection />
      <ProjectsSection />
      <SkillsSection />
      <CertificationsSection />
      <Footer />
      {showEasterEgg && <EasterEgg onClose={() => setShowEasterEgg(false)} />}
    </div>
  );
}