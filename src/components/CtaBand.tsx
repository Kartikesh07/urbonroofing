'use client';

import { useEffect, useRef } from 'react';
import MagneticButton from './ui/MagneticButton';

export default function CtaBand({ onBookClick }: { onBookClick: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    const innerBox = innerRef.current;
    if (!canvas || !container || !innerBox) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = container.offsetWidth);
    let height = (canvas.height = container.offsetHeight);

    const handleResize = () => {
      if (!canvas || !container) return;
      width = (canvas.width = container.offsetWidth);
      height = (canvas.height = container.offsetHeight);
    };
    window.addEventListener('resize', handleResize);

    interface CtaDrop {
      x: number;
      y: number;
      vy: number;
      vx: number;
      length: number;
      opacity: number;
    }

    const drops: CtaDrop[] = [];
    const maxDrops = 40;

    for (let i = 0; i < maxDrops; i++) {
      drops.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vy: 3 + Math.random() * 3,
        vx: -1 - Math.random() * 1.5,
        length: 8 + Math.random() * 8,
        opacity: 0.1 + Math.random() * 0.25,
      });
    }

    interface Splash {
      x: number;
      y: number;
      r: number;
      maxR: number;
      opacity: number;
    }
    const splashes: Splash[] = [];

    let animFrameId: number;

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      const isDark = document.documentElement.classList.contains('dark');
      const accentColor = isDark ? '211, 92, 61' : '179, 71, 41'; // terracotta rgb

      // Fetch inner box bounding rectangle relative to canvas
      const innerRect = innerBox.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();
      
      const boxLeft = innerRect.left - containerRect.left;
      const boxRight = innerRect.right - containerRect.left;
      const boxTop = innerRect.top - containerRect.top;
      const boxBottom = innerRect.bottom - containerRect.top;

      // Update and draw rain drops
      ctx.lineWidth = 1;
      drops.forEach((d) => {
        d.y += d.vy;
        d.x += d.vx;

        // Draw drop line
        ctx.strokeStyle = `rgba(${accentColor}, ${d.opacity})`;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - d.vx * 1.2, d.y - d.vy * 1.2);
        ctx.stroke();

        // Check intersection with the inner box borders
        const hitBoxTop = d.y >= boxTop - 2 && d.y <= boxTop + 8 && d.x >= boxLeft && d.x <= boxRight;
        const hitBoxLeftRight = (d.x >= boxLeft - 2 && d.x <= boxLeft + 6 && d.y >= boxTop && d.y <= boxBottom) ||
                                (d.x >= boxRight - 6 && d.x <= boxRight + 2 && d.y >= boxTop && d.y <= boxBottom);

        if (hitBoxTop || hitBoxLeftRight) {
          // Trigger a splash ripple
          splashes.push({
            x: d.x,
            y: d.y,
            r: 1,
            maxR: 8 + Math.random() * 8,
            opacity: d.opacity,
          });

          // Reset drop
          d.x = Math.random() * width;
          d.y = -20;
          d.vy = 3 + Math.random() * 3;
          d.vx = -1 - Math.random() * 1.5;
        }

        // Reset if offscreen bottom or sides
        if (d.y > height || d.x < -20 || d.x > width + 20) {
          d.x = Math.random() * width;
          d.y = -20;
          d.vy = 3 + Math.random() * 3;
          d.vx = -1 - Math.random() * 1.5;
        }
      });

      // Update and draw splash ripples
      splashes.forEach((s, idx) => {
        s.r += 0.4;
        s.opacity -= 0.025;

        ctx.strokeStyle = `rgba(${accentColor}, ${s.opacity})`;
        ctx.beginPath();
        ctx.ellipse(s.x, s.y, s.r, s.r * 0.4, 0, 0, Math.PI * 2);
        ctx.stroke();

        if (s.opacity <= 0 || s.r >= s.maxR) {
          splashes.splice(idx, 1);
        }
      });

      animFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animFrameId);
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative py-28 w-full bg-[#1C1E21] text-[#FAF8F5] overflow-hidden border-b border-brand-border/60 select-none transition-theme"
    >
      {/* Dynamic Canvas Rain Splash Overlay */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />

      {/* Plaster grain texture */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.015] bg-repeat bg-center" style={{ backgroundImage: `radial-gradient(circle, #fff 10%, transparent 11%)`, backgroundSize: '4px 4px' }} />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        
        {/* Border box frame */}
        <div
          ref={innerRef}
          className="border border-brand-terracotta/30 p-8 md:p-12 bg-[#222428]/45 shadow-2xl relative transition-theme"
        >
          
          {/* Accent corner brackets */}
          <div className="absolute -top-[1.5px] -left-[1.5px] w-3 h-3 border-t-2 border-l-2 border-brand-terracotta transition-theme" />
          <div className="absolute -top-[1.5px] -right-[1.5px] w-3 h-3 border-t-2 border-r-2 border-brand-terracotta transition-theme" />
          <div className="absolute -bottom-[1.5px] -left-[1.5px] w-3 h-3 border-b-2 border-l-2 border-brand-terracotta transition-theme" />
          <div className="absolute -bottom-[1.5px] -right-[1.5px] w-3 h-3 border-b-2 border-r-2 border-brand-terracotta transition-theme" />

          {/* Action Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-brand-terracotta/30 bg-brand-terracotta/5 text-brand-terracotta text-[10.5px] font-sans font-bold uppercase tracking-widest mb-6 transition-theme">
            <span>Restoration Audit Schedule</span>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-normal uppercase tracking-tight text-[#FAF8F5] leading-tight mb-6 max-w-2xl mx-auto">
            Ready to make your home waterproof and monsoon-ready?
          </h2>

          <p className="text-xs md:text-sm text-[#FAF8F5]/70 font-sans font-light leading-relaxed max-w-lg mx-auto mb-10">
            Schedule a diagnostic moisture audit with our registered civil engineers. We will map moisture gradients, run NDT checks, and prescribe a custom crystalline waterproofing blueprint.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <MagneticButton onClick={onBookClick}>
              <button className="px-8 py-4 bg-brand-terracotta text-[#FAF8F5] text-[11px] font-bold uppercase tracking-widest hover:bg-transparent hover:text-brand-terracotta border border-brand-terracotta transition-all duration-300 rounded-none shadow-sm transition-theme">
                Schedule Moisture Audit
              </button>
            </MagneticButton>

            <a
              href="tel:+919876543210"
              className="px-8 py-4 border border-[#FAF8F5]/20 hover:border-brand-terracotta text-[#FAF8F5]/80 hover:text-brand-terracotta text-[11px] font-bold uppercase tracking-widest transition-colors duration-300 cursor-none bg-black/10 hover:bg-transparent transition-theme"
            >
              Speak to Engineering Desk
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
