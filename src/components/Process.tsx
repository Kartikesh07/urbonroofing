'use client';

import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';

const steps = [
  {
    number: '01',
    phase: 'PHASE_01 // AUDIT',
    title: 'Thermal Moisture Survey',
    desc: 'Certified civil engineers inspect the structure using FLIR thermal cameras and digital moisture sensors to map moisture paths—eliminating contractor guesswork.',
    deliverable: 'Thermal Ingress Blueprint & Dampness Map',
    status: 'AUDIT_CALIBRATED',
    svg: (
      <svg className="w-full h-28 border border-brand-border/40 bg-brand-bg/40 select-none p-4" viewBox="0 0 100 60">
        {/* Grid coordinate lines */}
        <line x1="10" y1="30" x2="90" y2="30" stroke="var(--border-color)" strokeWidth="0.4" />
        <line x1="50" y1="10" x2="50" y2="50" stroke="var(--border-color)" strokeWidth="0.4" />
        <circle cx="50" cy="30" r="18" stroke="var(--border-color)" strokeWidth="0.4" fill="none" strokeDasharray="2 2" />
        <circle cx="50" cy="30" r="10" stroke="var(--border-color)" strokeWidth="0.4" fill="none" />
        
        {/* Radar pointer sweep */}
        <line x1="50" y1="30" x2="65" y2="18" stroke="var(--accent-terracotta)" strokeWidth="1" strokeLinecap="round" className="animate-spin origin-[50px_30px]" style={{ animationDuration: '6s' }} />
        
        {/* Highlight diagnosed leak */}
        <circle cx="68" cy="20" r="2" fill="#D35C3D" className="animate-ping" />
        <circle cx="68" cy="20" r="2" fill="#D35C3D" />
        <text x="73" y="21.5" className="fill-[#D35C3D] font-mono text-[4.5px] font-bold">NODE_02: 86% MOISTURE</text>
      </svg>
    ),
  },
  {
    number: '02',
    phase: 'PHASE_02 // DIAGNOSIS',
    title: 'Engineering & BOQ Blueprint',
    desc: 'We trace why the leak occurred and formulate targeted engineering solutions. We generate a detailed Bill-of-Quantities (BOQ) with precise specifications.',
    deliverable: 'Chartered Engineer Report & BOQ Specification',
    status: 'CAD_BOQ_REGISTERED',
    svg: (
      <svg className="w-full h-28 border border-brand-border/40 bg-brand-bg/40 select-none p-4" viewBox="0 0 100 60">
        {/* Concrete cross section slab */}
        <rect x="15" y="22" width="70" height="26" fill="none" stroke="var(--border-color)" strokeWidth="0.8" />
        
        {/* Rebar reinforcement grid */}
        <line x1="20" y1="29" x2="80" y2="29" stroke="var(--border-color)" strokeWidth="0.5" strokeDasharray="3 3" />
        <line x1="20" y1="41" x2="80" y2="41" stroke="var(--border-color)" strokeWidth="0.5" strokeDasharray="3 3" />
        <line x1="32" y1="24" x2="32" y2="46" stroke="var(--border-color)" strokeWidth="0.5" strokeDasharray="3 3" />
        <line x1="50" y1="24" x2="50" y2="46" stroke="var(--border-color)" strokeWidth="0.5" strokeDasharray="3 3" />
        <line x1="68" y1="24" x2="68" y2="46" stroke="var(--border-color)" strokeWidth="0.5" strokeDasharray="3 3" />
        
        {/* Crack ingress line */}
        <path d="M50,22 Q47,28 52,34 T48,44" stroke="#D35C3D" strokeWidth="1" fill="none" />
        
        {/* Dimensions labels */}
        <line x1="32" y1="12" x2="68" y2="12" stroke="var(--accent-spruce)" strokeWidth="0.6" />
        <line x1="32" y1="9" x2="32" y2="15" stroke="var(--accent-spruce)" strokeWidth="0.6" />
        <line x1="68" y1="9" x2="68" y2="15" stroke="var(--accent-spruce)" strokeWidth="0.6" />
        <text x="50" y="8" textAnchor="middle" className="fill-brand-fg font-mono text-[4.5px] font-bold">INGRESS DEPTH: 22mm</text>
      </svg>
    ),
  },
  {
    number: '03',
    phase: 'PHASE_03 // TREATMENT',
    title: 'Crystalline Encapsulation',
    desc: 'Our civil crews apply targeted crystalline waterproofing layers and PU injections, creating an integrated barrier inside concrete pores for permanent protection.',
    deliverable: 'Sealed Protective Envelope & 10-Yr Warranty',
    status: 'WARRANTY_UNDERWRITTEN',
    svg: (
      <svg className="w-full h-28 border border-brand-border/40 bg-brand-bg/40 select-none p-4" viewBox="0 0 100 60">
        {/* Protected slab */}
        <rect x="15" y="24" width="70" height="22" fill="none" stroke="var(--border-color)" strokeWidth="0.8" />
        
        {/* Active crystalline waterproof coating layer */}
        <rect x="15" y="21" width="70" height="5" fill="var(--accent-spruce)" className="opacity-20" />
        <line x1="15" y1="21" x2="85" y2="21" stroke="var(--accent-spruce)" strokeWidth="1.5" />
        
        {/* Water drops bouncing off */}
        <path d="M28,8 L28,14" stroke="var(--accent-terracotta)" strokeWidth="0.8" strokeLinecap="round" />
        <path d="M28,14 L25,12" stroke="var(--accent-terracotta)" strokeWidth="0.8" strokeLinecap="round" />
        
        <path d="M50,6 L50,12" stroke="var(--accent-terracotta)" strokeWidth="0.8" strokeLinecap="round" />
        <path d="M50,12 L53,10" stroke="var(--accent-terracotta)" strokeWidth="0.8" strokeLinecap="round" />

        <path d="M72,9 L72,15" stroke="var(--accent-terracotta)" strokeWidth="0.8" strokeLinecap="round" />
        <path d="M72,15 L69,13" stroke="var(--accent-terracotta)" strokeWidth="0.8" strokeLinecap="round" />
        
        {/* Sealing verification indicator */}
        <text x="50" y="52" textAnchor="middle" className="fill-brand-spruce font-mono text-[4.5px] font-bold tracking-wide">100% SEALED WATERPROOF SHIELD</text>
      </svg>
    ),
  },
];

export default function Process() {
  return (
    <div id="process" className="relative bg-brand-bg py-24 border-b border-brand-border/60 transition-theme select-none">
      {/* Grid overlay background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--grid-color)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-color)_1px,transparent_1px)] bg-[size:4.5rem_4.5rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-brand-terracotta/25 bg-brand-terracotta/5 text-brand-terracotta text-[10.5px] font-bold uppercase tracking-widest mb-4 transition-theme">
            <span>Our Methodology</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-light text-brand-fg leading-none tracking-tight transition-theme">
            The Diagnostics Path
          </h2>
          <p className="text-sm sm:text-base text-brand-fg/60 font-sans font-light leading-relaxed max-w-2xl mt-4 transition-theme">
            A precise, scientific workflow mapping leakage pathways, identifying underlying structural decay, and executing permanent sealing.
          </p>
        </div>

        {/* 3-Column Stepped Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mt-8">
          {steps.map((step, idx) => {
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 0.8, delay: idx * 0.12 }}
                className="border border-brand-border/60 bg-brand-card/30 p-6 md:p-8 flex flex-col justify-between transition-all duration-300 hover:border-brand-terracotta/55 hover:bg-brand-card/50 transition-theme group"
              >
                <div className="flex flex-col gap-6">
                  {/* Phase ID Header */}
                  <div className="flex justify-between items-center border-b border-brand-border/40 pb-4">
                    <span className="font-mono text-[9px] text-brand-fg/40 uppercase tracking-widest font-bold">
                      {step.phase}
                    </span>
                    <span className="font-sans text-5xl font-light text-brand-fg/15 group-hover:text-brand-terracotta/30 transition-colors duration-300">
                      {step.number}
                    </span>
                  </div>

                  {/* Geometric Engineering Schematic */}
                  <div className="w-full mb-2">
                    {step.svg}
                  </div>

                  {/* Slogan & Title */}
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-display text-base font-semibold uppercase tracking-wider text-brand-fg transition-theme">
                      {step.title}
                    </h3>
                  </div>

                  {/* Body Text */}
                  <p className="text-xs sm:text-[13px] text-brand-fg/70 leading-relaxed font-sans font-light transition-theme">
                    {step.desc}
                  </p>
                </div>

                {/* Technical Deliverables Footer */}
                <div className="mt-8 pt-4 border-t border-brand-border/40 flex flex-col gap-3">
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-[8px] text-brand-fg/30 uppercase tracking-wider">DELIVERABLE</span>
                    <span className="text-[11.5px] font-bold text-brand-fg/80 leading-normal font-sans">
                      {step.deliverable}
                    </span>
                  </div>

                  <div className="flex justify-between items-center font-mono text-[9px] text-brand-fg/40 pt-1">
                    <span className="opacity-55">SYS_STATUS // OK</span>
                    <span className="text-brand-terracotta font-bold flex items-center gap-1">
                      <ShieldCheck size={11} className="text-brand-terracotta" />
                      {step.status}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
