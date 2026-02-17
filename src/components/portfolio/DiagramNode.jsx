import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const shapeStyles = {
  rectangle: 'rounded-xl',
  diamond: 'rotate-45',
  cylinder: 'rounded-t-full rounded-b-full',
  hexagon: 'clip-path-hexagon',
  circle: 'rounded-full',
};

export default function DiagramNode({ 
  children, 
  shape = 'rectangle', 
  className = '',
  glowOnHover = true,
  delay = 0,
  size = 'default',
  onClick,
  id
}) {
  const sizeClasses = {
    small: 'p-3',
    default: 'p-5',
    large: 'p-8',
  };

  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={glowOnHover ? { 
        scale: 1.02,
        transition: { duration: 0.2 }
      } : {}}
      onClick={onClick}
      className={cn(
        'relative backdrop-blur-sm border-2 transition-all duration-300',
        'bg-white/80 dark:bg-slate-900/80',
        'border-emerald-600/30 dark:border-emerald-500/30',
        glowOnHover && 'hover:border-emerald-500 dark:hover:border-emerald-400',
        glowOnHover && 'hover:shadow-[0_0_30px_rgba(74,124,89,0.3)] dark:hover:shadow-[0_0_30px_rgba(74,124,89,0.4)]',
        shapeStyles[shape],
        sizeClasses[size],
        onClick && 'cursor-pointer',
        className
      )}
    >
      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-emerald-600/50 dark:border-emerald-400/50 rounded-tl-lg" />
      <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-emerald-600/50 dark:border-emerald-400/50 rounded-tr-lg" />
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-emerald-600/50 dark:border-emerald-400/50 rounded-bl-lg" />
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-emerald-600/50 dark:border-emerald-400/50 rounded-br-lg" />
      
      {shape === 'diamond' ? (
        <div className="-rotate-45">{children}</div>
      ) : (
        children
      )}
    </motion.div>
  );
}