import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X, Terminal } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navItems = [
  { id: 'hero', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certs' },
];

export default function Navigation({ isDark, toggleTheme }) {
  const [activeSection, setActiveSection] = useState('hero');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Find active section
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-stone-50/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-emerald-600/10 dark:border-emerald-400/10' 
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.div 
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => scrollToSection('hero')}
              whileHover={{ scale: 1.02 }}
            >
              <div className="p-1.5 rounded-lg bg-emerald-600/10 dark:bg-emerald-400/10 border border-emerald-600/30 dark:border-emerald-400/30">
                <Terminal className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
              </div>
              <span className="font-mono font-bold text-slate-800 dark:text-stone-100">
                DV
              </span>
              <span className="hidden sm:inline font-mono text-xs text-slate-500 dark:text-stone-500">
                // portfolio
              </span>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-3 py-1.5 font-mono text-sm rounded-lg transition-all ${
                    activeSection === item.id
                      ? 'bg-emerald-600/10 dark:bg-emerald-400/10 text-emerald-700 dark:text-emerald-400 border border-emerald-600/30 dark:border-emerald-400/30'
                      : 'text-slate-600 dark:text-stone-400 hover:text-slate-800 dark:hover:text-stone-200'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Right side */}
            <div className="flex items-center gap-2">
              {/* Theme toggle */}
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className="relative overflow-hidden"
              >
                <AnimatePresence mode="wait">
                  {isDark ? (
                    <motion.div
                      key="sun"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Sun className="w-4 h-4 text-amber-500" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="moon"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Moon className="w-4 h-4 text-slate-600" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </Button>

              {/* Mobile menu button */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-16 left-0 right-0 z-40 bg-stone-50/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-emerald-600/10 dark:border-emerald-400/10 md:hidden"
          >
            <div className="p-4 space-y-2">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full px-4 py-3 font-mono text-sm rounded-lg text-left transition-all ${
                    activeSection === item.id
                      ? 'bg-emerald-600/10 dark:bg-emerald-400/10 text-emerald-700 dark:text-emerald-400 border border-emerald-600/30 dark:border-emerald-400/30'
                      : 'text-slate-600 dark:text-stone-400'
                  }`}
                >
                  <span className="text-emerald-600/50 dark:text-emerald-400/50 mr-2">//</span>
                  {item.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mini-map (desktop only) */}
      <div className="hidden lg:block fixed right-6 top-1/2 -translate-y-1/2 z-40">
        <div className="flex flex-col gap-2 p-2 rounded-lg bg-stone-100/80 dark:bg-slate-800/80 backdrop-blur-sm border border-emerald-600/20 dark:border-emerald-400/20">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="group relative"
              title={item.label}
            >
              <div className={`w-2 h-2 rounded-full transition-all ${
                activeSection === item.id
                  ? 'bg-emerald-500 scale-125'
                  : 'bg-slate-400 dark:bg-slate-600 hover:bg-emerald-400'
              }`} />
              <span className="absolute right-6 top-1/2 -translate-y-1/2 px-2 py-0.5 bg-slate-800 text-white text-xs font-mono rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}