'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

interface MeasuringTapeCounterProps {
  value: string; // e.g., "50,000", "7", "100%"
  className?: string;
  delay?: number;
}

export default function MeasuringTapeCounter({ value, className = '', delay = 0 }: MeasuringTapeCounterProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-10% 0px' });
  const [trigger, setTrigger] = useState(false);

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => {
        setTrigger(true);
      }, delay * 1000);
      return () => clearTimeout(timer);
    }
  }, [isInView, delay]);

  // Split string into characters
  const chars = value.split('');

  return (
    <div
      ref={containerRef}
      className={`inline-flex items-center bg-[#F2C94C] text-[#1C1E21] py-1.5 px-3 border-y border-black/25 relative overflow-hidden font-mono shadow-sm select-none ${className}`}
      style={{
        backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 4px, rgba(0, 0, 0, 0.1) 4px, rgba(0, 0, 0, 0.1) 5px)',
      }}
    >
      {/* Top and Bottom Tick Marks */}
      <div className="absolute top-0 left-0 right-0 h-1 flex justify-between px-1 opacity-60">
        {Array.from({ length: 15 }).map((_, i) => (
          <span key={i} className={`w-[1px] bg-black ${i % 5 === 0 ? 'h-1.5' : 'h-1'}`} />
        ))}
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-1 flex justify-between px-1 opacity-60">
        {Array.from({ length: 15 }).map((_, i) => (
          <span key={i} className={`w-[1px] bg-black ${i % 5 === 0 ? 'h-1.5' : 'h-1'}`} />
        ))}
      </div>

      {/* Digits and Text */}
      <div className="flex items-center relative z-10 font-bold text-sm md:text-base tracking-tighter pt-0.5">
        {chars.map((char, index) => {
          const isDigit = /\d/.test(char);

          if (!isDigit) {
            return (
              <span key={index} className="px-0.5">
                {char}
              </span>
            );
          }

          const digitVal = parseInt(char, 10);

          return (
            <div
              key={index}
              className="relative h-[24px] w-[12px] overflow-hidden flex flex-col items-center justify-start"
            >
              <motion.div
                animate={trigger ? { y: -digitVal * 24 } : { y: 0 }}
                transition={{
                  type: 'spring',
                  staggerChildren: 0.1,
                  stiffness: 40,
                  damping: 15,
                  mass: 0.8,
                }}
                className="flex flex-col"
              >
                {Array.from({ length: 10 }).map((_, idx) => (
                  <span
                    key={idx}
                    className="h-[24px] flex items-center justify-center text-xs leading-none font-bold"
                  >
                    {idx}
                  </span>
                ))}
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
