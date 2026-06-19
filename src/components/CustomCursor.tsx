'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export default function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const [cursorType, setCursorType] = useState<'default' | 'pointer' | 'drag' | 'view'>('default');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Disable custom cursor on touch screens
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouch) return;

    setIsVisible(true);

    const onMouseMove = (e: MouseEvent) => {
      const { clientX: x, clientY: y } = e;
      gsap.to(ringRef.current, {
        x,
        y,
        duration: 0.12,
        ease: 'power2.out',
      });
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const clickableParent = target.closest('a, button, [role="button"], input, select, textarea');
      const customCursorData = target.closest('[data-cursor]')?.getAttribute('data-cursor');

      if (customCursorData === 'drag') {
        setCursorType('drag');
      } else if (customCursorData === 'view') {
        setCursorType('view');
      } else if (clickableParent) {
        setCursorType('pointer');
      } else {
        setCursorType('default');
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', onMouseOver);

    // Hide native cursor
    document.documentElement.style.cursor = 'none';

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
      document.documentElement.style.cursor = 'auto';
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      ref={ringRef}
      className="pointer-events-none fixed top-0 left-0 z-9999 flex items-center justify-center select-none"
      style={{
        width: cursorType === 'default' ? '24px' : cursorType === 'pointer' ? '40px' : '56px',
        height: cursorType === 'default' ? '24px' : cursorType === 'pointer' ? '40px' : '56px',
        transform: 'translate(-50%, -50%)',
        transition: 'width 0.25s cubic-bezier(0.25, 1, 0.5, 1), height 0.25s cubic-bezier(0.25, 1, 0.5, 1)',
      }}
    >
      {/* Clean outer ring */}
      <div className={`absolute inset-0 border rounded-full transition-all duration-300 ${
        cursorType === 'pointer' 
          ? 'border-brand-terracotta/40 bg-brand-terracotta/5' 
          : cursorType === 'drag' || cursorType === 'view'
            ? 'border-brand-terracotta/60 bg-brand-terracotta/10'
            : 'border-brand-terracotta/30'
      }`} />
      
      {/* Center dot */}
      {cursorType === 'default' && (
        <div className="w-[4px] h-[4px] bg-brand-terracotta rounded-full" />
      )}

      {/* Label overlays for Drag / View */}
      {cursorType === 'drag' && (
        <span className="font-sans text-[9px] font-bold tracking-widest text-brand-terracotta uppercase">
          DRAG
        </span>
      )}
      {cursorType === 'view' && (
        <span className="font-sans text-[9px] font-bold tracking-widest text-brand-terracotta uppercase">
          VIEW
        </span>
      )}
    </div>
  );
}
