'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Sun, Moon } from 'lucide-react';
import MagneticButton from './ui/MagneticButton';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#why-us' },
  { name: 'Services', href: '#services' },
  { name: 'Methodology', href: '#process' },
  { name: 'Journal', href: '#blogs' },
  { name: 'FAQ', href: '#faq' },
];

export default function Header({ onBookClick }: { onBookClick: () => void }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setTheme('dark');
      document.documentElement.classList.add('dark');
    } else {
      setTheme('light');
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (theme === 'light') {
      setTheme('dark');
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      setTheme('light');
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 50);

      if (currentScrollY > lastScrollY && currentScrollY > 150) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);

      const sections = navLinks.map((link) => link.href.substring(1));
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140 && rect.bottom >= 140) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const scrollTo = (id: string) => {
    setIsMobileOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
          !isVisible ? '-translate-y-full' : 'translate-y-0'
        } ${
          isScrolled
            ? 'bg-brand-bg/90 backdrop-blur-md py-3.5 border-brand-border/60'
            : 'bg-transparent py-6 border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          
          {/* Logo - Serif Architectural Branding */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('home');
            }}
            className="flex items-baseline gap-2 group cursor-none"
          >
            <span className="font-display font-bold text-lg sm:text-xl tracking-wider text-brand-fg group-hover:text-brand-terracotta transition-colors duration-300">
              Urban<span className="font-light italic">Roof</span>
            </span>
            <span className="font-sans text-[9px] uppercase tracking-widest text-brand-fg/45 font-light hidden sm:inline ml-2">
              Atelier of Structural Restoration
            </span>
          </a>

          {/* Desktop Nav - Clean spacing */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const sectionId = link.href.substring(1);
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(sectionId);
                  }}
                  className={`relative text-[11px] font-bold tracking-widest uppercase py-1 cursor-none transition-colors duration-300 ${
                    isActive ? 'text-brand-terracotta' : 'text-brand-fg/60 hover:text-brand-fg'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute bottom-0 left-0 w-full h-[0.5px] bg-brand-terracotta"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* CTA Link Group */}
          <div className="hidden md:flex items-center gap-6">
            <a
              href="tel:+919876543210"
              className="flex items-center gap-2 text-[11px] font-bold tracking-widest uppercase text-brand-fg/70 hover:text-brand-terracotta cursor-none transition-colors duration-300"
            >
              <Phone size={10} className="text-brand-terracotta" />
              <span>+91 98765 43210</span>
            </a>

            {/* Tactile Sun/Moon Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 border border-brand-border/60 text-brand-fg/70 hover:text-brand-terracotta hover:border-brand-terracotta/40 transition-colors duration-300 cursor-none flex items-center justify-center bg-brand-card/40 rounded-none"
              aria-label="Toggle Theme"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={theme}
                  initial={{ rotate: -45, scale: 0.8, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: 45, scale: 0.8, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="flex items-center justify-center"
                >
                  {theme === 'dark' ? <Sun size={11} className="text-brand-terracotta" /> : <Moon size={11} className="text-brand-terracotta" />}
                </motion.div>
              </AnimatePresence>
            </button>
            
            <MagneticButton onClick={onBookClick}>
              <button className="px-5 py-2.5 bg-transparent text-brand-fg text-[11px] font-bold uppercase tracking-widest border border-brand-fg/80 hover:bg-brand-terracotta hover:border-brand-terracotta hover:text-brand-bg transition-all duration-300 rounded-none">
                Request Audit
              </button>
            </MagneticButton>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-4">
            <button
              onClick={onBookClick}
              className="px-3 py-1.5 bg-brand-terracotta text-brand-bg text-[10px] font-bold uppercase tracking-widest"
            >
              Book Audit
            </button>
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="p-1.5 text-brand-fg/80 hover:text-brand-terracotta transition-colors"
              aria-label="Toggle Menu"
            >
              {isMobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Blueprint Nav Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.35 }}
            className="fixed inset-y-0 right-0 left-12 md:left-1/3 z-40 bg-brand-card border-l border-brand-border/60 backdrop-blur-lg pt-24 px-8 flex flex-col justify-between pb-8 lg:hidden shadow-2xl"
          >
            <div className="flex flex-col gap-6 relative z-10">
              <span className="font-sans text-[10px] tracking-widest text-brand-fg/40 uppercase mb-4 block border-b border-brand-border/40 pb-2">
                Menu Directory
              </span>
              {navLinks.map((link, idx) => {
                const sectionId = link.href.substring(1);
                const isActive = activeSection === sectionId;
                return (
                  <motion.a
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    key={link.name}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(sectionId);
                    }}
                    className={`text-lg font-display tracking-widest uppercase ${
                      isActive ? 'text-brand-terracotta' : 'text-brand-fg/70'
                    }`}
                  >
                    <span className="font-sans text-[11px] text-brand-terracotta/50 mr-4">0{idx + 1}.</span>
                    {link.name}
                  </motion.a>
                );
              })}
            </div>

            <div className="relative z-10 flex flex-col gap-4 border-t border-brand-border/40 pt-6">
              <div className="flex items-center justify-between">
                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-3 text-[12px] font-bold uppercase tracking-widest text-brand-fg/80"
                >
                  <Phone size={12} className="text-brand-terracotta" />
                  <span>+91 98765 43210</span>
                </a>

                {/* Tactile Sun/Moon Theme Toggle (Mobile) */}
                <button
                  onClick={toggleTheme}
                  className="p-2.5 border border-brand-border/60 text-brand-fg/70 hover:text-brand-terracotta transition-colors duration-300 flex items-center justify-center bg-brand-card/40 rounded-none"
                  aria-label="Toggle Theme"
                >
                  {theme === 'dark' ? <Sun size={12} className="text-brand-terracotta" /> : <Moon size={12} className="text-brand-terracotta" />}
                </button>
              </div>
              
              <p className="text-[10px] text-brand-fg/40 uppercase tracking-widest font-sans font-light">
                Atelier of Building Diagnostics & Waterproofing
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
