'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Crosshair, Wrench, Palette, Hammer, ArrowRight } from 'lucide-react';
import BeforeAfterSlider from './BeforeAfterSlider';

const services = [
  {
    id: 'waterproofing',
    title: 'Waterproofing Barrier Systems',
    shortDesc: 'Terrace, bathroom, and basement multi-layer crystalline shields.',
    extendedDesc: 'Scientific, multi-barrier waterproofing designed by structural engineers. We apply crystalline membrane systems, acrylic-polyurethane liquid membranes, and chemical pressure injection systems to secure structural concrete and arrest leakages.',
    features: ['10-Year structural warranty underwritten', 'ISO-certified elastomeric coatings', 'Infrared moisture scan post-validation'],
    icon: ShieldCheck,
    // Custom material hover background
    overlay: (
      <svg className="absolute inset-0 w-full h-full text-brand-terracotta/[0.04] pointer-events-none transition-theme" viewBox="0 0 200 100" fill="currentColor">
        {/* Trowel swipe shape */}
        <path d="M10,80 C50,90 120,40 180,60 C150,30 90,20 10,80 Z" />
        <path d="M40,50 C80,60 140,20 190,40 C170,10 110,10 40,50 Z" opacity="0.5" />
      </svg>
    ),
  },
  {
    id: 'leakage',
    title: 'Moisture Mapping & Pipeline Scan',
    shortDesc: 'Non-invasive thermal thermography and acoustic tracking.',
    extendedDesc: 'Locating internal structural leak sources without masonry demolition. We employ high-resolution thermal imaging cameras, acoustic sonic pipeline tracking, and tracer gas sensors to map moisture gradients.',
    features: ['98% Diagnostic mapping precision', 'Non-destructive testing (zero masonry damage)', 'Legally admissible structural audit reports'],
    icon: Crosshair,
    overlay: (
      <svg className="absolute inset-0 w-full h-full text-brand-terracotta/[0.04] pointer-events-none transition-theme" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.5">
        {/* Radar/Sonar scanning grid circles */}
        <circle cx="50" cy="50" r="40" strokeDasharray="2 2" />
        <circle cx="50" cy="50" r="25" />
        <circle cx="50" cy="50" r="10" />
        <line x1="10" y1="50" x2="90" y2="50" />
        <line x1="50" y1="10" x2="50" y2="90" />
      </svg>
    ),
  },
  {
    id: 'repair',
    title: 'Structural Masonry Restoration',
    shortDesc: 'Remedying concrete spalling, carbonation, and columns.',
    extendedDesc: 'Treating concrete sickness, spalling, and columns. We apply polymer-modified micro-concrete, carbon wrap fiber reinforcement, and epoxy injections to return structural load capacity to compromised beams.',
    features: ['Compliance with seismic restoration codes', 'Rebar rust treatment chemical coats', 'Remedial BOQ prepared by chartered engineers'],
    icon: Wrench,
    overlay: (
      <svg className="absolute inset-0 w-full h-full text-brand-terracotta/[0.03] pointer-events-none transition-theme" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.6">
        {/* Brick wall pattern sketch */}
        <path d="M0,20 L100,20 M0,40 L100,40 M0,60 L100,60 M0,80 L100,80" />
        <path d="M25,0 L25,20 M75,0 L75,20 M50,20 L50,40 M0,40 L0,60 M100,40 L100,60 M25,60 L25,80 M75,60 L75,80 M50,80 L50,100" />
      </svg>
    ),
  },
  {
    id: 'painting',
    title: 'Hydrophobic Protection Coating',
    shortDesc: 'Crack-bridging paints for extreme monsoon resistance.',
    extendedDesc: 'Protective coatings that act as secondary waterproofing barriers. We apply high-performance hydrophobic, elastic exterior coatings designed to bridge hairline cracks and resist extreme monsoon cycles.',
    features: ['Elastic crack-bridging technology', 'Algae and structural fungal resistance', 'Up to 7 years weather protection warranty'],
    icon: Palette,
    overlay: (
      <svg className="absolute inset-0 w-full h-full text-brand-terracotta/[0.04] pointer-events-none transition-theme" viewBox="0 0 100 100" fill="currentColor">
        {/* Broad vertical paint roller strokes */}
        <rect x="25" y="10" width="18" height="80" rx="2" />
        <rect x="55" y="25" width="18" height="60" rx="2" opacity="0.6" />
      </svg>
    ),
  },
  {
    id: 'fitouts',
    title: 'Civil Transformations & Tiling',
    shortDesc: 'Complete bathroom transformations and tiling works.',
    extendedDesc: 'Providing full-service interior civil fit-outs, tiling, bathroom masonry renovations, and functional layout carpentry, backed by our structural inspection teams.',
    features: ['Tiling with high-strength epoxy grouting', 'Integrated modular wardrobe & kitchen masonry', 'End-to-end site supervisor handholding'],
    icon: Hammer,
    overlay: (
      <svg className="absolute inset-0 w-full h-full text-brand-terracotta/[0.03] pointer-events-none transition-theme" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.5">
        {/* Diagonal tiling grid */}
        <path d="M-50,50 L150,-50 M-50,100 L150,0 M-50,150 L150,50 M-50,200 L150,100" />
        <path d="M-50,-50 L150,150 M-50,0 L150,200 M-50,50 L150,250 M-50,100 L150,300" />
      </svg>
    ),
  },
];

export default function Services() {
  const [activeService, setActiveService] = useState('waterproofing');
  const currentService = services.find((s) => s.id === activeService) || services[0];

  return (
    <section id="services" className="py-24 relative w-full bg-brand-bg transition-theme border-b border-brand-border/60 select-none">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--grid-color)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-color)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-brand-terracotta/25 bg-brand-terracotta/5 text-brand-terracotta text-[10px] font-bold uppercase tracking-widest mb-4 transition-theme">
            <span>Specialist Diagnostic Services</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-normal text-brand-fg mb-4 leading-none transition-theme">
            Auditing & Restoration Systems
          </h2>
          <p className="text-xs md:text-sm text-brand-fg/60 font-sans font-light leading-relaxed transition-theme">
            We provide deep structural engineering services. We map the problem, analyze root causes, and execute standard repairs backed by warranties.
          </p>
        </div>

        {/* Asymmetric Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Services List / Selection - Left Column (lg:col-span-6) */}
          <div className="lg:col-span-6 flex flex-col gap-0 border-t border-brand-border/60 transition-theme">
            {services.map((service, idx) => {
              const isSelected = activeService === service.id;
              return (
                <div
                  key={service.id}
                  onMouseEnter={() => setActiveService(service.id)}
                  onClick={() => setActiveService(service.id)}
                  className={`group relative text-left p-6 border-b border-brand-border/60 transition-all duration-300 cursor-none flex flex-col gap-3 rounded-none overflow-hidden ${
                    isSelected ? 'bg-brand-card/70' : 'bg-transparent'
                  } transition-theme`}
                >
                  {/* Subtle material texture overlay rendered inline */}
                  {isSelected && (
                    <div className="absolute inset-0 z-0">
                      {service.overlay}
                    </div>
                  )}

                  <div className="flex items-center justify-between relative z-10">
                    <div className="flex items-center gap-4">
                      <span className="font-sans text-[11px] text-brand-fg/30 transition-theme">0{idx + 1}</span>
                      <h3 className={`font-display text-xs sm:text-sm font-normal uppercase tracking-wider transition-colors duration-300 ${
                        isSelected ? 'text-brand-terracotta' : 'text-brand-fg/80 group-hover:text-brand-fg'
                      } transition-theme`}>
                        {service.title}
                      </h3>
                    </div>
                    
                    <ArrowRight size={12} className={`transition-all duration-300 ${
                      isSelected ? 'translate-x-1 text-brand-terracotta' : 'text-brand-fg/20 group-hover:text-brand-fg/50'
                    } transition-theme`} />
                  </div>

                  <p className="text-[12px] text-brand-fg/50 leading-relaxed font-sans font-light pl-6 relative z-10 transition-theme">
                    {service.shortDesc}
                  </p>

                  <AnimatePresence>
                    {isSelected && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden pl-6 border-t border-brand-border/30 pt-3 mt-1 relative z-10 transition-theme"
                      >
                        <p className="text-[12px] text-brand-fg/70 leading-relaxed font-sans font-light mb-4 transition-theme">
                          {service.extendedDesc}
                        </p>
                        <div className="flex flex-col gap-2">
                          {service.features.map((f, i) => (
                            <div key={i} className="flex items-center gap-2 text-[11px] font-mono text-brand-terracotta transition-theme">
                              <span className="w-1.5 h-[1.5px] bg-brand-terracotta transition-theme" />
                              <span>{f}</span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Interactive Before/After Proof Screen - Right Column (lg:col-span-6) */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="flex flex-col gap-2 border-b border-brand-border/40 pb-4 transition-theme">
              <span className="font-sans text-[10px] uppercase tracking-widest text-brand-terracotta font-bold block mb-1 transition-theme">
                Structural Assessment Comparison
              </span>
              <h3 className="font-display text-sm sm:text-base font-normal uppercase tracking-wider text-brand-fg transition-theme">
                Dampness scan vs Crystalline Seal
              </h3>
              <p className="text-[12px] text-brand-fg/50 leading-relaxed max-w-md transition-theme">
                Slide the horizontal tracing visor left and right to inspect the masonry before treatment and the secure engineered results.
              </p>
            </div>

            {/* Embed the comparison slider */}
            <BeforeAfterSlider />

            {/* Detailed specification table */}
            <div className="border border-brand-border/60 bg-brand-card/40 p-4 font-mono text-[11px] text-brand-fg/50 flex items-center justify-between select-none transition-theme">
              <div className="flex flex-col gap-1">
                <div>BARRIER SYSTEM: <span className="text-brand-fg font-bold transition-theme">CRYSTALLINE MEMBRANE + PU GROUT</span></div>
                <div>VALIDATION DESK: <span className="text-brand-fg font-bold transition-theme">REGISTERED CIVIL ENGINEERS</span></div>
              </div>
              <span className="text-brand-terracotta font-bold tracking-wider transition-theme">ATELIER CERTIFIED</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
