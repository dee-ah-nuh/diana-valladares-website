import React, { useState } from 'react';
import { motion } from 'framer-motion';
import DiagramNode from './DiagramNode';
import TypewriterText from './TypewriterText';
import { Github, Linkedin, Mail, MapPin, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HeroSection() {
  const [titleComplete, setTitleComplete] = useState(false);

  const socialLinks = [
    { icon: Github, href: 'https://github.com/dee-ah-nuh', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/diana-valladares/', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:dvalladares@luc.edu', label: 'Email' },
  ];

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <DiagramNode 
          className="relative overflow-visible"
          size="large"
          delay={0.2}
        >
          {/* Status indicator */}
          <motion.div 
            className="absolute -top-3 left-6 px-3 py-1 bg-emerald-600/10 dark:bg-emerald-400/10 border border-emerald-600/30 dark:border-emerald-400/30 rounded-full flex items-center gap-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-xs font-mono text-emerald-700 dark:text-emerald-400">Available for opportunities</span>
          </motion.div>

          <div className="flex flex-col lg:flex-row items-center gap-8 pt-4">
            {/* Profile Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="relative"
            >
              <div className="w-32 h-32 lg:w-40 lg:h-40 rounded-full border-2 border-emerald-600/50 dark:border-emerald-400/50 p-1 bg-gradient-to-br from-emerald-600/20 to-transparent">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-slate-300 to-slate-400 dark:from-slate-600 dark:to-slate-700 flex items-center justify-center overflow-hidden">
                  <span className="text-4xl lg:text-5xl font-mono font-bold text-slate-600 dark:text-slate-300">DV</span>
                </div>
              </div>
              {/* Decorative ring */}
              <motion.div 
                className="absolute inset-0 rounded-full border border-emerald-500/30"
                animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </motion.div>

            {/* Content */}
            <div className="flex-1 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mb-2 font-mono text-sm text-emerald-700 dark:text-emerald-400"
              >
                {'// Hello, World!'}
              </motion.div>
              
              <h1 className="text-3xl lg:text-5xl font-mono font-bold text-slate-800 dark:text-stone-100 mb-3">
                <TypewriterText 
                  text="Diana Valladares" 
                  delay={700}
                  speed={80}
                  onComplete={() => setTitleComplete(true)}
                />
              </h1>

              <motion.h2 
                className="text-xl lg:text-2xl font-mono text-emerald-700 dark:text-emerald-400 mb-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: titleComplete ? 1 : 0 }}
                transition={{ duration: 0.5 }}
              >
                Senior Data Engineer
              </motion.h2>

              <motion.p 
                className="text-slate-600 dark:text-stone-300 font-mono text-sm lg:text-base max-w-lg mb-6 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: titleComplete ? 1 : 0, y: titleComplete ? 0 : 20 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                Building scalable data pipelines and cloud infrastructure. 
                Passionate about transforming raw data into actionable insights 
                through elegant, maintainable solutions.
              </motion.p>

              <motion.div 
                className="flex items-center justify-center lg:justify-start gap-2 text-sm text-slate-500 dark:text-stone-400 font-mono mb-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: titleComplete ? 1 : 0 }}
                transition={{ delay: 0.4 }}
              >
                <MapPin className="w-4 h-4" />
                <span>Chicago, IL</span>
              </motion.div>

              {/* Social Links */}
              <motion.div 
                className="flex items-center justify-center lg:justify-start gap-3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: titleComplete ? 1 : 0, y: titleComplete ? 0 : 20 }}
                transition={{ delay: 0.5 }}
              >
                {socialLinks.map((link, i) => (
                  <Button
                    key={link.label}
                    variant="outline"
                    size="icon"
                    className="border-emerald-600/30 dark:border-emerald-400/30 hover:border-emerald-500 hover:bg-emerald-500/10 transition-all"
                    asChild
                  >
                    <a href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label}>
                      <link.icon className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                    </a>
                  </Button>
                ))}
                <Button
                  className="ml-2 bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-sm"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Get in Touch
                </Button>
              </motion.div>
            </div>
          </div>

          {/* Node label */}
          <motion.div 
            className="absolute -bottom-3 right-6 px-2 py-0.5 bg-stone-100 dark:bg-slate-900 border border-emerald-600/30 dark:border-emerald-400/30 rounded text-[10px] font-mono text-slate-500 dark:text-stone-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            node::hero
          </motion.div>
        </DiagramNode>

        {/* Scroll indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <span className="text-xs font-mono text-slate-500 dark:text-stone-400">scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-5 h-8 border-2 border-emerald-600/30 dark:border-emerald-400/30 rounded-full flex justify-center pt-1"
          >
            <div className="w-1 h-2 bg-emerald-600/50 dark:bg-emerald-400/50 rounded-full" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}