import React, { useState, useEffect } from 'react';
import Navigation from '@/components/portfolio/Navigation';
import DotGridBackground from '@/components/portfolio/DotGridBackground';
import ParticleBackground from '@/components/portfolio/ParticleBackground';
import HeroSection from '@/components/portfolio/HeroSection';
import ProjectsSection from '@/components/portfolio/ProjectsSection';
import ExperienceSection from '@/components/portfolio/ExperienceSection';
import SkillsSection from '@/components/portfolio/SkillsSection';
import CertificationsSection from '@/components/portfolio/CertificationsSection';
import Footer from '@/components/portfolio/Footer';
import EasterEgg from '@/components/portfolio/EasterEgg';

export default function Portfolio() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('portfolio-theme');
      if (stored) return stored === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-slate-950 text-slate-800 dark:text-stone-100 transition-colors duration-300">
      {/* Custom styles for monospace font */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700&display=swap');
        
        .font-mono {
          font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        }

        /* Smooth scrolling */
        html {
          scroll-behavior: smooth;
        }

        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: transparent;
        }
        ::-webkit-scrollbar-thumb {
          background: #4a7c59;
          border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #5f8a6b;
        }

        /* Selection color */
        ::selection {
          background: rgba(74, 124, 89, 0.3);
        }
      `}</style>

      {/* Background layers */}
      <DotGridBackground />
      <ParticleBackground />

      {/* Navigation */}
      <Navigation isDark={isDark} toggleTheme={toggleTheme} />

      {/* Main content */}
      <main className="relative z-10">
        <HeroSection />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection />
        <CertificationsSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Easter egg */}
      <EasterEgg />
    </div>
  );
}