import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

export default function ConnectorLine({ 
  from, 
  to, 
  type = 'straight', // straight, curved, arrow
  className = '',
  strokeWidth = 2,
  animated = true,
  showArrow = true,
  delay = 0
}) {
  const pathRef = useRef(null);
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [pathLength, setPathLength] = useState(0);

  useEffect(() => {
    if (pathRef.current) {
      setPathLength(pathRef.current.getTotalLength());
    }
  }, [from, to]);

  const getPath = () => {
    const midX = (from.x + to.x) / 2;
    const midY = (from.y + to.y) / 2;
    
    switch (type) {
      case 'curved':
        return `M ${from.x} ${from.y} Q ${midX} ${from.y} ${midX} ${midY} Q ${midX} ${to.y} ${to.x} ${to.y}`;
      case 'step':
        return `M ${from.x} ${from.y} L ${from.x} ${midY} L ${to.x} ${midY} L ${to.x} ${to.y}`;
      default:
        return `M ${from.x} ${from.y} L ${to.x} ${to.y}`;
    }
  };

  return (
    <svg 
      ref={containerRef}
      className={`absolute top-0 left-0 w-full h-full pointer-events-none z-0 ${className}`}
      style={{ overflow: 'visible' }}
    >
      <defs>
        <marker
          id="arrowhead"
          markerWidth="10"
          markerHeight="7"
          refX="9"
          refY="3.5"
          orient="auto"
        >
          <polygon
            points="0 0, 10 3.5, 0 7"
            className="fill-emerald-600/60 dark:fill-emerald-400/60"
          />
        </marker>
        <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" className="text-emerald-600 dark:text-emerald-400" stopColor="currentColor" stopOpacity="0.3" />
          <stop offset="50%" className="text-emerald-600 dark:text-emerald-400" stopColor="currentColor" stopOpacity="0.8" />
          <stop offset="100%" className="text-emerald-600 dark:text-emerald-400" stopColor="currentColor" stopOpacity="0.3" />
        </linearGradient>
      </defs>
      
      {/* Background glow line */}
      <motion.path
        d={getPath()}
        fill="none"
        className="stroke-emerald-500/20 dark:stroke-emerald-400/20"
        strokeWidth={strokeWidth + 4}
        strokeLinecap="round"
      />
      
      {/* Main line */}
      <motion.path
        ref={pathRef}
        d={getPath()}
        fill="none"
        stroke="url(#lineGradient)"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={pathLength}
        initial={{ strokeDashoffset: pathLength }}
        animate={isInView ? { strokeDashoffset: 0 } : { strokeDashoffset: pathLength }}
        transition={{ duration: 1.2, delay, ease: "easeInOut" }}
        markerEnd={showArrow ? "url(#arrowhead)" : undefined}
      />
      
      {/* Animated pulse dot */}
      {animated && isInView && (
        <motion.circle
          r="4"
          className="fill-emerald-500 dark:fill-emerald-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0] }}
          transition={{ duration: 2, delay: delay + 1, repeat: Infinity, repeatDelay: 3 }}
        >
          <animateMotion
            dur="2s"
            repeatCount="indefinite"
            begin={`${delay + 1}s`}
            path={getPath()}
          />
        </motion.circle>
      )}
    </svg>
  );
}