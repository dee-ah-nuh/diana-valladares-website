import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Heart, Terminal } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12 px-4 border-t border-emerald-600/10 dark:border-emerald-400/10">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          {/* Logo */}
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="p-1.5 rounded-lg bg-emerald-600/10 dark:bg-emerald-400/10 border border-emerald-600/30 dark:border-emerald-400/30">
              <Terminal className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
            </div>
            <span className="font-mono font-bold text-slate-800 dark:text-stone-100">
              Diana Valladares
            </span>
          </div>

          {/* Tagline */}
          <p className="font-mono text-sm text-slate-600 dark:text-stone-400 mb-6 max-w-md mx-auto">
            Building data pipelines and cloud infrastructure. 
            Always learning, always building.
          </p>

          {/* Social links */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <a 
              href="#" 
              className="p-2 rounded-lg border border-slate-300 dark:border-slate-700 hover:border-emerald-500 hover:bg-emerald-500/10 transition-all"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4 text-slate-600 dark:text-stone-400" />
            </a>
            <a 
              href="#" 
              className="p-2 rounded-lg border border-slate-300 dark:border-slate-700 hover:border-emerald-500 hover:bg-emerald-500/10 transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4 text-slate-600 dark:text-stone-400" />
            </a>
            <a 
              href="mailto:dvalladares@luc.edu" 
              className="p-2 rounded-lg border border-slate-300 dark:border-slate-700 hover:border-emerald-500 hover:bg-emerald-500/10 transition-all"
              aria-label="Email"
            >
              <Mail className="w-4 h-4 text-slate-600 dark:text-stone-400" />
            </a>
          </div>

          {/* Divider */}
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent mx-auto mb-6" />

          {/* Copyright */}
          <div className="font-mono text-xs text-slate-500 dark:text-stone-500">
            <p className="mb-1">
              <span className="text-emerald-600/50 dark:text-emerald-400/50">{'// '}</span>
              © {currentYear} Diana Valladares. All rights reserved.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}