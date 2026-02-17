import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Coffee, Music, Gamepad2, Cat, Pizza } from 'lucide-react';
import { Button } from '@/components/ui/button';

const funFacts = [
  { icon: Coffee, text: "Runs on 4+ cups of coffee daily ☕", color: "text-amber-600" },
  { icon: Music, text: "Codes best with lo-fi beats 🎵", color: "text-purple-600" },
  { icon: Gamepad2, text: "Retro gaming enthusiast 🎮", color: "text-blue-600" },
  { icon: Cat, text: "Has 2 cats: Spark and Query 🐱", color: "text-pink-600" },
  { icon: Pizza, text: "Believes pizza is a food group 🍕", color: "text-red-600" },
];

export default function EasterEgg() {
  const [isOpen, setIsOpen] = useState(false);
  const [konamiProgress, setKonamiProgress] = useState(0);

  // Konami Code: ↑ ↑ ↓ ↓ ← → ← → B A
  const konamiCode = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'KeyB', 'KeyA'
  ];

  const handleKeyDown = useCallback((event) => {
    const key = event.code;
    
    if (key === konamiCode[konamiProgress]) {
      const newProgress = konamiProgress + 1;
      setKonamiProgress(newProgress);
      
      if (newProgress === konamiCode.length) {
        setIsOpen(true);
        setKonamiProgress(0);
      }
    } else {
      setKonamiProgress(0);
    }
  }, [konamiProgress]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
          onClick={() => setIsOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.5, rotate: -10, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            exit={{ scale: 0.5, rotate: 10, opacity: 0 }}
            transition={{ type: "spring", damping: 15 }}
            onClick={(e) => e.stopPropagation()}
            className="relative bg-gradient-to-br from-stone-50 to-stone-100 dark:from-slate-900 dark:to-slate-800 border-2 border-emerald-500 rounded-2xl p-8 max-w-md w-full shadow-2xl shadow-emerald-500/20"
          >
            {/* Sparkle decorations */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-4 -left-4"
            >
              <Sparkles className="w-8 h-8 text-emerald-500" />
            </motion.div>
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute -top-4 -right-4"
            >
              <Sparkles className="w-6 h-6 text-amber-500" />
            </motion.div>

            {/* Close button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4"
            >
              <X className="w-4 h-4" />
            </Button>

            {/* Content */}
            <div className="text-center mb-6">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-5xl mb-4"
              >
                🎉
              </motion.div>
              <h3 className="font-mono font-bold text-xl text-slate-800 dark:text-stone-100 mb-2">
                You found the secret!
              </h3>
              <p className="font-mono text-sm text-emerald-700 dark:text-emerald-400">
                {'// node::fun_facts unlocked'}
              </p>
            </div>

            <div className="space-y-3">
              {funFacts.map((fact, index) => (
                <motion.div
                  key={index}
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3 p-3 bg-white/50 dark:bg-slate-800/50 rounded-lg border border-slate-200 dark:border-slate-700"
                >
                  <fact.icon className={`w-5 h-5 ${fact.color}`} />
                  <span className="font-mono text-sm text-slate-700 dark:text-stone-300">
                    {fact.text}
                  </span>
                </motion.div>
              ))}
            </div>

            <motion.div 
              className="mt-6 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <p className="font-mono text-[10px] text-slate-400 dark:text-stone-600">
                {'/* Now you know the real me! */'}
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}