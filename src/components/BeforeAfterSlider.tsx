'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { AlertTriangle, ShieldCheck, ArrowLeftRight } from 'lucide-react';

export default function BeforeAfterSlider() {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage
  const [isDragging, setIsDragging] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 600, height: 400 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Measure container dimensions
  useEffect(() => {
    if (!containerRef.current) return;
    const updateDimensions = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setDimensions({
          width: rect.width || 600,
          height: rect.height || 400,
        });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  const onMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onTouchStart = () => {
    setIsDragging(true);
  };

  // Generate the clay roof-tile wavy clipPath (scalloped edge bulge to left)
  const xPixel = (sliderPosition / 100) * dimensions.width;
  const tileHeight = 45; // pixel height of one tile scallop
  const tileDepth = 12; // bulge depth in pixels
  const numTiles = Math.ceil(dimensions.height / tileHeight);

  let pathD = `M ${dimensions.width} 0 `; // Start top-right
  pathD += `L ${dimensions.width} ${dimensions.height} `; // Line to bottom-right
  pathD += `L ${xPixel} ${dimensions.height} `; // Line to bottom-left at divider position

  // Draw scallops climbing vertically up
  for (let i = numTiles; i >= 0; i--) {
    const yStart = Math.min(dimensions.height, i * tileHeight);
    const yEnd = Math.max(0, (i - 1) * tileHeight);
    const yMid = yStart - (yStart - yEnd) / 2;

    // Spanish roof tile curve (bulging to the left)
    pathD += `Q ${xPixel - tileDepth} ${yMid}, ${xPixel} ${yEnd} `;
  }

  pathD += 'Z'; // Close shape back to top-right

  return (
    <div
      ref={containerRef}
      data-cursor="drag"
      className="relative w-full h-[320px] md:h-[400px] bg-brand-card border border-brand-border/60 overflow-hidden select-none cursor-none flex items-center justify-center transition-theme shadow-inner"
    >
      {/* ---------------- BEFORE SIDE (Left Background) ---------------- */}
      <div className="absolute inset-0 bg-[#EFECE6] w-full h-full">
        <Image
          src="/leak-before.png"
          alt="Damaged concrete with water leakage"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover filter grayscale contrast-[1.1]"
        />
        
        {/* Warning label overlay */}
        <div className="absolute top-4 left-4 z-30 inline-flex items-center gap-1.5 px-2.5 py-1 bg-brand-terracotta/95 border border-brand-terracotta/20 text-[#FAF8F5] text-[10.5px] font-bold uppercase tracking-wider font-sans transition-theme">
          <AlertTriangle size={10} className="animate-pulse" />
          <span>Active Ingress & Peeling</span>
        </div>
      </div>

      {/* ---------------- AFTER SIDE (Right Foreground Wavy Clip Layer) ---------------- */}
      <div
        className="absolute inset-0 w-full h-full z-10 pointer-events-none"
        style={{ clipPath: 'url(#tile-wipe-clip)' }}
      >
        <div className="relative w-full h-full">
          <Image
            src="/leak-after.png"
            alt="Waterproofed sealed concrete"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover filter grayscale contrast-[1.1]"
          />
          
          {/* Secure seal label overlay */}
          <div className="absolute top-4 right-4 z-30 inline-flex items-center gap-1.5 px-2.5 py-1 bg-brand-bg/95 border border-brand-border/60 text-brand-fg text-[10.5px] font-bold uppercase tracking-wider font-sans transition-theme">
            <ShieldCheck size={10} className="text-brand-terracotta" />
            <span>Hydrophobic Sealed Substrate</span>
          </div>
        </div>
      </div>

      {/* Dynamic clipPath declaration */}
      <svg className="absolute w-0 h-0" aria-hidden="true">
        <defs>
          <clipPath id="tile-wipe-clip">
            <path d={pathD} />
          </clipPath>
        </defs>
      </svg>

      {/* ---------------- SLIDER DRAGGABLE CONTROL BAR ---------------- */}
      <div
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
        className="absolute inset-y-0 w-[1px] bg-brand-terracotta/80 flex items-center justify-center transition-all duration-75 cursor-none z-20"
        style={{ left: `${sliderPosition}%` }}
      >
        {/* Clay tile handle */}
        <div
          className="w-8 h-8 bg-[#F9F6F0] dark:bg-[#1C1E21] border border-brand-terracotta text-brand-terracotta flex items-center justify-center rounded-none shadow-xl hover:bg-brand-terracotta hover:text-white transition-colors duration-300 relative"
          style={{
            clipPath: 'polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)', // pentagonal tile shape
          }}
        >
          <ArrowLeftRight size={10} className="mt-1" />
        </div>
      </div>
    </div>
  );
}
