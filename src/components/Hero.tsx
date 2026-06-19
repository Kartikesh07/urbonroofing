'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShieldCheck } from 'lucide-react';
import MagneticButton from './ui/MagneticButton';
import MeasuringTapeCounter from './ui/MeasuringTapeCounter';

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

export default function Hero({ onBookClick }: { onBookClick: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // GSAP entrance animation for stacked layout elements
    gsap.fromTo(
      '.hero-stacked-anim',
      { opacity: 0, y: 25 },
      {
        opacity: 1,
        y: 0,
        duration: 1.0,
        stagger: 0.1,
        ease: 'power3.out',
      }
    );
  }, []);

  // Canvas rain-beading and slide loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    // Dynamic house coordinates based on scaling
    let peakX = width * 0.5;
    let peakY = height * 0.35;
    let leftEaveX = width * 0.18;
    let leftEaveY = height * 0.65;
    let rightEaveX = width * 0.82;
    let rightEaveY = height * 0.65;

    const handleResize = () => {
      if (!canvas) return;
      width = (canvas.width = canvas.offsetWidth);
      height = (canvas.height = canvas.offsetHeight);
      peakX = width * 0.5;
      peakY = height * 0.35;
      leftEaveX = width * 0.18;
      leftEaveY = height * 0.65;
      rightEaveX = width * 0.82;
      rightEaveY = height * 0.65;
    };
    window.addEventListener('resize', handleResize);

    interface RainParticle {
      x: number;
      y: number;
      vy: number;
      vx: number;
      length: number;
      sliding: boolean;
      slideProgress: number; // 0 to 1
      slideDir: number; // -1 = left slope, 1 = right slope
    }

    const particles: RainParticle[] = [];
    const maxParticles = 55;

    for (let i = 0; i < maxParticles; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height - height,
        vy: 4 + Math.random() * 5,
        vx: -1.2 - Math.random() * 1.8, // wind effect
        length: 10 + Math.random() * 8,
        sliding: false,
        slideProgress: 0,
        slideDir: 0,
      });
    }

    let animFrameId: number;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const isDark = document.documentElement.classList.contains('dark');

      // Draw stylized building blueprint elevation sketch
      ctx.beginPath();
      // Ground slab
      ctx.moveTo(width * 0.1, height * 0.85);
      ctx.lineTo(width * 0.9, height * 0.85);
      // Walls
      ctx.moveTo(leftEaveX + 24, leftEaveY);
      ctx.lineTo(leftEaveX + 24, height * 0.85);
      ctx.moveTo(rightEaveX - 24, rightEaveY);
      ctx.lineTo(rightEaveX - 24, height * 0.85);
      
      // Structural details/columns inside
      ctx.moveTo(width * 0.38, height * 0.85);
      ctx.lineTo(width * 0.38, height * 0.52);
      ctx.moveTo(width * 0.62, height * 0.85);
      ctx.lineTo(width * 0.62, height * 0.52);

      ctx.strokeStyle = isDark ? 'rgba(249, 246, 240, 0.08)' : 'rgba(28, 30, 33, 0.08)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Draw foundation hatched grid lines
      ctx.beginPath();
      for (let x = width * 0.12; x <= width * 0.88; x += 14) {
        ctx.moveTo(x, height * 0.85);
        ctx.lineTo(x - 4, height * 0.87);
      }
      ctx.strokeStyle = isDark ? 'rgba(249, 246, 240, 0.05)' : 'rgba(28, 30, 33, 0.05)';
      ctx.stroke();

      // Draw the waterproofing membrane barrier (the roof line) - The protected envelope
      ctx.beginPath();
      ctx.moveTo(leftEaveX, leftEaveY);
      ctx.lineTo(peakX, peakY);
      ctx.lineTo(rightEaveX, rightEaveY);
      ctx.strokeStyle = isDark ? '#D35C3D' : '#B34729'; // Terracotta
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Draw protective crystalline seal barrier glow on the roof line
      ctx.beginPath();
      ctx.moveTo(leftEaveX, leftEaveY - 4);
      ctx.lineTo(peakX, peakY - 8);
      ctx.lineTo(rightEaveX, rightEaveY - 4);
      ctx.strokeStyle = isDark ? 'rgba(66, 99, 87, 0.4)' : 'rgba(44, 71, 62, 0.3)';
      ctx.lineWidth = 4;
      ctx.stroke();

      // Update and draw rain particles
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = isDark ? 'rgba(211, 92, 61, 0.4)' : 'rgba(44, 71, 62, 0.35)'; // Terracotta or Spruce drops

      particles.forEach((p) => {
        if (!p.sliding) {
          p.y += p.vy;
          p.x += p.vx;

          // Draw drop segment
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - p.vx * 1.2, p.y - p.vy * 1.2);
          ctx.stroke();

          // Check hit on the roof slope
          if (p.x >= leftEaveX && p.x <= rightEaveX) {
            let roofY = 0;
            let dir = 0;
            if (p.x < peakX) {
              const pct = (p.x - leftEaveX) / (peakX - leftEaveX);
              roofY = leftEaveY + pct * (peakY - leftEaveY);
              dir = -1; // slides down-left
            } else {
              const pct = (p.x - peakX) / (rightEaveX - peakX);
              roofY = peakY + pct * (rightEaveY - peakY);
              dir = 1; // slides down-right
            }

            if (p.y >= roofY - 6 && p.y <= roofY + 8) {
              p.sliding = true;
              p.slideDir = dir;
              if (dir === -1) {
                p.slideProgress = (p.x - leftEaveX) / (peakX - leftEaveX);
              } else {
                p.slideProgress = (p.x - peakX) / (rightEaveX - peakX);
              }
            }
          }
        } else {
          // Slide along the roof
          if (p.slideDir === -1) {
            p.slideProgress -= 0.012; // Slide down-left
            if (p.slideProgress <= 0) {
              p.sliding = false;
              p.x = leftEaveX;
              p.y = leftEaveY;
              p.vy = 4 + Math.random() * 3; // drip speed
              p.vx = -0.5; // slight wind drip
            } else {
              p.x = leftEaveX + p.slideProgress * (peakX - leftEaveX);
              p.y = leftEaveY + p.slideProgress * (peakY - leftEaveY);
            }
          } else {
            p.slideProgress += 0.012; // Slide down-right
            if (p.slideProgress >= 1) {
              p.sliding = false;
              p.x = rightEaveX;
              p.y = rightEaveY;
              p.vy = 4 + Math.random() * 3; // drip speed
              p.vx = -0.5;
            } else {
              p.x = peakX + p.slideProgress * (rightEaveX - peakX);
              p.y = peakY + p.slideProgress * (rightEaveY - peakY);
            }
          }

          // Draw beading drop
          ctx.beginPath();
          ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
          ctx.fillStyle = isDark ? '#D35C3D' : '#B34729';
          ctx.fill();
        }

        // Reset if offscreen
        if (p.y > height || p.x < 0 || p.x > width) {
          p.x = Math.random() * width;
          p.y = -30;
          p.vy = 4 + Math.random() * 5;
          p.vx = -1.5 - Math.random() * 2;
          p.sliding = false;
          p.slideDir = 0;
        }
      });

      animFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animFrameId);
    };
  }, []);

  // Parallax calculations
  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const x = (clientX - window.innerWidth / 2) / (window.innerWidth / 2);
    const y = (clientY - window.innerHeight / 2) / (window.innerHeight / 2);
    setParallax({ x, y });
  };

  return (
    <section
      id="home"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen w-full flex flex-col bg-brand-bg transition-theme overflow-hidden border-b border-brand-border/60 pt-28 pb-16 justify-between"
    >
      {/* Subtle Grid overlay background texture */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--grid-color)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-color)_1px,transparent_1px)] bg-[size:4.5rem_4.5rem] pointer-events-none" />

      {/* TOP HALF: Grand Editorial Slogan & Metadata (Full Width Stack) */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 w-full flex flex-col gap-6 relative z-10">
        
        {/* Category & Status Row */}
        <div className="hero-stacked-anim flex flex-col sm:flex-row justify-between sm:items-center gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-brand-terracotta/25 bg-brand-terracotta/5 text-brand-terracotta text-[10.5px] font-bold uppercase tracking-widest w-fit transition-theme">
            <span className="w-1.5 h-1.5 bg-brand-terracotta rounded-full animate-pulse" />
            <span>7+ Years of Engineering Excellence</span>
          </div>

          <div className="flex items-center gap-1.5 font-mono text-[9px] text-brand-fg/40 uppercase tracking-widest">
            <span className="w-1.5 h-1.5 bg-brand-spruce rounded-full" />
            <span>Engineering Standard Compliant</span>
          </div>
        </div>

        {/* Headline */}
        <div className="hero-stacked-anim my-2">
          <h1 className="font-sans text-5xl sm:text-6xl md:text-7xl font-light text-brand-fg leading-[1.04] tracking-tight transition-theme select-none">
            The <span className="font-semibold text-brand-fg">Science</span> of <span className="font-semibold text-brand-fg">Structural</span> <br />
            <span className="font-display italic text-brand-terracotta font-normal">Protection.</span>
          </h1>
        </div>

        {/* Blueprint Line Break */}
        <div className="hero-stacked-anim w-full h-[1px] bg-brand-border/60 my-2" />

        {/* Slogan & Action Block */}
        <div className="hero-stacked-anim flex flex-col lg:grid lg:grid-cols-12 gap-8 items-start justify-between">
          <p className="lg:col-span-7 text-sm sm:text-base text-brand-fg/70 leading-relaxed font-sans font-light transition-theme">
            We diagnose structural leakage, concrete dampness, and roof degradation using non-destructive moisture mapping. Certified civil engineers trace the moisture path to secure your structure—zero contractor guesswork.
          </p>
          
          <div className="lg:col-span-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full justify-end">
            <MagneticButton onClick={onBookClick}>
              <button className="px-8 py-4 bg-brand-terracotta text-[#FAF8F5] text-[11px] font-bold uppercase tracking-widest hover:bg-transparent hover:text-brand-terracotta border border-brand-terracotta transition-all duration-300 rounded-none shadow-md cursor-none">
                Book Home Inspection
              </button>
            </MagneticButton>

            <a
              href="#services"
              className="px-8 py-4 border border-brand-fg/20 hover:border-brand-terracotta text-brand-fg/80 hover:text-brand-terracotta text-[11px] font-bold uppercase tracking-widest text-center transition-all duration-300 cursor-none bg-brand-card/20 hover:bg-transparent transition-theme"
            >
              Explore Diagnostics
            </a>
          </div>
        </div>
      </div>

      {/* BOTTOM HALF: Visual Blueprint Showcase & Roofing Services Panel (Full Width Stack) */}
      <div className="hero-stacked-anim max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 mt-12 relative z-10 flex-1 items-stretch">
        
        {/* Left Panel: Blueprint Structural Viewport */}
        <div className="lg:col-span-7 relative border border-brand-border/60 bg-brand-card/25 w-full aspect-[16/10] lg:aspect-auto lg:h-[420px] overflow-hidden flex items-center justify-center transition-theme group">
          {/* Background image inside blueprint viewer */}
          <div
            ref={imageContainerRef}
            className="absolute inset-0 w-full h-full opacity-60 scale-105 pointer-events-none transition-transform duration-300 ease-out group-hover:scale-100"
            style={{
              transform: `translate(${parallax.x * -10}px, ${parallax.y * -10}px)`,
            }}
          >
            <Image
              src="/hero-monsoon.png"
              alt="Rooftop structural review"
              fill
              priority
              className="object-cover object-center filter grayscale contrast-[1.1]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-transparent to-brand-bg opacity-90 transition-theme" />
          </div>

          {/* Active Canvas Scan Loop */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none z-20 transition-transform duration-300 ease-out"
            style={{
              transform: `translate(${parallax.x * 6}px, ${parallax.y * 6}px)`,
            }}
          />

          {/* Viewfinder Blueprint Specs */}
          <div className="absolute top-4 left-4 z-30 font-mono text-[8px] text-brand-fg/50 uppercase tracking-widest bg-brand-bg/90 border border-brand-border/50 px-2.5 py-1">
            VIEWFINDER: APEX_SECTOR_ELEVATION
          </div>
          
          <div className="absolute bottom-4 left-4 z-30 font-mono text-[8px] text-brand-fg/50 uppercase tracking-widest bg-brand-bg/90 border border-brand-border/50 px-2.5 py-1">
            ZOOM: 1.0X // RES: 1080P
          </div>
        </div>

        {/* Right Panel: Roofing Solutions Deck */}
        <div className="lg:col-span-5 border border-brand-border/60 bg-brand-card/40 p-6 flex flex-col gap-5 justify-between transition-theme">
          
          <div className="flex flex-col gap-4">
            {/* Panel Header */}
            <div className="flex justify-between items-center border-b border-brand-border/50 pb-3">
              <div className="flex flex-col">
                <span className="font-mono text-[8px] text-brand-fg/40 uppercase tracking-widest">ROOFING_SOLUTIONS</span>
                <span className="font-display text-xs font-bold tracking-wider text-brand-fg uppercase mt-0.5">
                  Professional Civil Diagnostics
                </span>
              </div>
            </div>

            {/* Core Roofing Services List */}
            <div className="flex flex-col gap-4 py-1">
              {[
                {
                  num: '01',
                  name: 'Thermal Moisture Mapping',
                  desc: 'Non-destructive thermal scans to pinpoint water ingress pathways and hidden dampness.',
                },
                {
                  num: '02',
                  name: 'Crystalline Pore Sealing',
                  desc: 'High-pressure chemical injections to seal concrete capillaries and stop water entry.',
                },
                {
                  num: '03',
                  name: 'Resilient Membrane Shields',
                  desc: 'Multi-layer elastomeric coating systems engineered to withstand severe monsoon loads.',
                },
                {
                  num: '04',
                  name: '10-Year Waterproof Warranty',
                  desc: 'Legally underwritten structural security certificates backed by engineer audits.',
                },
              ].map((service, index) => (
                <div key={index} className="flex gap-4 items-start border-b border-brand-border/40 pb-3 last:border-0 last:pb-0">
                  <span className="font-mono text-xs font-bold text-brand-terracotta">{service.num}.</span>
                  <div className="flex flex-col gap-0.5">
                    <h4 className="text-[11.5px] font-bold uppercase tracking-wide text-brand-fg">
                      {service.name}
                    </h4>
                    <p className="text-[11.5px] text-brand-fg/60 font-sans font-light leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Specifications Panel */}
          <div className="border-t border-brand-border/50 pt-4 flex justify-between items-center w-full">
            <div className="flex justify-between items-center w-full font-mono text-[9px] text-brand-fg/50">
              <div className="flex items-center gap-1.5 uppercase font-bold text-brand-terracotta">
                <ShieldCheck size={12} className="text-brand-terracotta" />
                <span>100% Certified Civil Engineers</span>
              </div>
              <span className="opacity-45">SPEC_REG: ISO_9001</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
