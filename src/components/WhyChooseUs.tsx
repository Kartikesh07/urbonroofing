'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Cpu, Activity, Award, Check } from 'lucide-react';

const tabsData = [
  {
    id: 'professionals',
    index: '01',
    title: 'Chartered Engineers',
    subtitle: 'Accredited Civil & Structural Specialists Only',
    image: '/engineer-inspect.png',
    caption: 'Certified engineer conducting a non-destructive thermal moisture audit.',
    desc: 'Unlike traditional contractors who rely on visual estimates, UrbanRoof only dispatches certified civil engineers equipped with high-precision moisture tracking tools. They analyze masonry load physics and concrete stress factors.',
    specs: [
      { name: 'ACCREDITATION', value: 'B.Eng / M.Eng Civil' },
      { name: 'DIAGNOSTIC HOURS', value: '200+ Hours NDT' },
      { name: 'AUTHORITY', value: 'Chartered structural seal' },
    ],
    features: [
      'Salaried, unbiased engineers with zero contractor commission stakes',
      'Continuous diagnostic calibration training on acoustic sensors',
      'Comprehensive, legally admissible engineering reports',
    ],
    metric: '45+ Civil Engineers Deployed',
    icon: Shield,
  },
  {
    id: 'tech',
    index: '02',
    title: 'NDT Diagnostic Tech',
    subtitle: 'Non-Destructive Sensor Profiling',
    image: '/engineer-inspect.png', // Reusing engineer inspect for diagnostic tech focus
    caption: 'Infrared moisture maps and pinless digital scans detect hidden paths.',
    desc: 'We map structural envelopes and scan deep columns without drilling holes or breaking masonry. Our sensor rigs track hidden internal pipeline routes, cavity voids, and floor seepage vectors.',
    specs: [
      { name: 'INFRARED TECH', value: 'FLIR Thermal Sensors' },
      { name: 'MOISTURE GAUGES', value: 'Digital Pinless Nodes' },
      { name: 'PROBES', value: 'Endoscope Cavity Probes' },
    ],
    features: [
      'Locate sub-floor terrace leaks without breaking tiles',
      'Map concrete carbonation and rebar corrosion profiles',
      'Detailed volumetric moisture scan reports',
    ],
    metric: 'Sensor-Driven Scans',
    icon: Cpu,
  },
  {
    id: 'pricing',
    index: '03',
    title: 'BOQ Transparency',
    subtitle: 'Target Remedial Prescriptions',
    image: '/leak-before.png', // Showing moisture mapping/problem image
    caption: 'Volumetric mapping guides the precise billing layout for repair chemical ports.',
    desc: 'A paid inspection maps the precise source of structural damage. Rather than over-scoping treatments, we prescribe targeted chemical ports and seal coordinates, saving you up to 40% on bills.',
    specs: [
      { name: 'BILLING COMPLIANCE', value: 'Itemized BOQ Lists' },
      { name: 'CONTRACTOR CHOICE', value: 'Complete Autonomy' },
      { name: 'COST REDUCTION', value: 'Up to 40% Saved' },
    ],
    features: [
      'No contractor commission bias; pure engineering audits',
      'Clear chemical specifications (including polyurethane, epoxy coatings)',
      'Itemized material volume estimates (prevents contractor padding)',
    ],
    metric: 'Save ~40% Waterproofing Costs',
    icon: Activity,
  },
  {
    id: 'satisfaction',
    index: '04',
    title: 'Structural Warranties',
    subtitle: 'Underwritten Waterproofing Certificates',
    image: '/leak-after.png', // Showing clean waterproofed substrate
    caption: 'A post-waterproofing thermal scan validates the crystalline lattice seal.',
    desc: 'We do not just hand you a diagnostic report and leave. UrbanRoof supervises remedial treatments, conducts post-treatment thermographic audits, and issues long-term warranties.',
    specs: [
      { name: 'WARRANTY LIFETIME', value: 'Up to 10 Years' },
      { name: 'POST-AUDIT SCAN', value: 'Double verification' },
      { name: 'INSURANCE COVER', value: 'Underwritten structural seal' },
    ],
    features: [
      'Rigorous post-waterproofing validation check',
      'Material quality monitoring during civil execution',
      'Underwritten structural warranties for certified projects',
    ],
    metric: '4.8/5 Customer Rating',
    icon: Award,
  },
];

export default function WhyChooseUs() {
  const [activeTab, setActiveTab] = useState('professionals');
  const currentTab = tabsData.find((t) => t.id === activeTab) || tabsData[0];
  const IconComponent = currentTab.icon;

  return (
    <section id="why-us" className="py-24 relative w-full bg-brand-bg transition-theme overflow-hidden border-b border-brand-border/60">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--grid-color)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-color)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-brand-terracotta/25 bg-brand-terracotta/5 text-brand-terracotta text-[10px] font-bold uppercase tracking-widest mb-4 transition-theme">
            <span>Engineering Difference</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-normal text-brand-fg mb-4 leading-none transition-theme">
            Why Choose UrbanRoof?
          </h2>
          <p className="text-xs md:text-sm text-brand-fg/60 font-sans font-light leading-relaxed transition-theme">
            We approach home services with structural engineering precision. We focus on diagnosing properties using physical masonry principles before recommending targeted treatments.
          </p>
        </div>

        {/* Overlapping Sheet Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Index Tabs - Left Column (lg:col-span-4) */}
          <div className="lg:col-span-4 flex flex-col gap-2">
            <span className="font-sans text-[10px] tracking-widest text-brand-fg/30 uppercase mb-2 block border-b border-brand-border/40 pb-2 transition-theme">
              Atelier Specifications
            </span>
            {tabsData.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`group relative text-left p-4 border transition-all duration-300 flex items-center justify-between cursor-none rounded-none ${
                    isSelected
                      ? 'bg-brand-terracotta/5 border-brand-terracotta shadow-[0_0_15px_rgba(179,71,41,0.05)]'
                      : 'bg-brand-card/25 border-brand-border/40 text-brand-border hover:border-brand-border/80'
                  } transition-theme`}
                >
                  <div className="flex items-center gap-4">
                    <span className={`font-sans text-[11px] font-bold ${isSelected ? 'text-brand-terracotta' : 'text-brand-fg/30'} transition-theme`}>
                      {tab.index}
                    </span>
                    <span className={`font-display text-xs font-normal uppercase tracking-wider ${isSelected ? 'text-brand-terracotta' : 'text-brand-fg/70 group-hover:text-brand-fg'} transition-theme`}>
                      {tab.title}
                    </span>
                  </div>

                  <tab.icon
                    size={14}
                    className={`transition-colors duration-300 ${isSelected ? 'text-brand-terracotta' : 'text-brand-fg/30 group-hover:text-brand-fg/60'} transition-theme`}
                  />
                </button>
              );
            })}
          </div>

          {/* Details Specification Sheet - Right Column (lg:col-span-8) */}
          <div className="lg:col-span-8">
            <div className="border-[0.5px] border-brand-border/60 bg-brand-card p-6 md:p-10 h-full flex flex-col justify-between relative min-h-[420px] shadow-sm transition-theme">
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start h-full"
                >
                  {/* Left Specs Text (md:col-span-7) */}
                  <div className="md:col-span-7 flex flex-col gap-5">
                    <div className="border-b border-brand-border/40 pb-4 transition-theme">
                      <span className="font-sans text-[10px] uppercase tracking-widest text-brand-terracotta font-bold block mb-1 transition-theme">
                        Technical Specification — Phase {currentTab.index}
                      </span>
                      <h3 className="font-display text-sm sm:text-base font-normal uppercase tracking-wide text-brand-fg leading-none mt-1.5 transition-theme">
                        {currentTab.subtitle}
                      </h3>
                    </div>

                    {/* Split parameters table */}
                    <div className="grid grid-cols-3 gap-3 border border-brand-border/40 bg-brand-bg/50 p-3.5 font-sans text-[10.5px] text-brand-fg/70 select-none transition-theme">
                      {currentTab.specs.map((s, idx) => (
                        <div key={idx} className="flex flex-col gap-1 border-r border-brand-border/40 last:border-r-0 last:pr-0 pr-2 transition-theme">
                          <span className="text-[9.5px] text-brand-fg/40 font-medium uppercase">{s.name}</span>
                          <span className="text-brand-fg font-bold uppercase transition-theme">{s.value}</span>
                        </div>
                      ))}
                    </div>

                    <p className="text-xs text-brand-fg/70 leading-relaxed font-sans font-light transition-theme">
                      {currentTab.desc}
                    </p>

                    {/* Bullet checklist features */}
                    <div className="flex flex-col gap-2.5">
                      {currentTab.features.map((feature, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-[11.5px] font-sans text-brand-fg/60 leading-relaxed transition-theme">
                          <Check size={11} className="text-brand-terracotta mt-0.5 flex-shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>

                    <div className="border border-brand-border/40 bg-brand-bg/50 px-4 py-2.5 flex items-center justify-between text-[10px] font-mono text-brand-fg/50 mt-2 select-none transition-theme">
                      <div className="flex items-center gap-2">
                        <IconComponent size={11} className="text-brand-terracotta animate-pulse" />
                        <span>METRIC CONFIRMATION</span>
                      </div>
                      <span className="text-brand-terracotta font-bold uppercase transition-theme">{currentTab.metric}</span>
                    </div>
                  </div>

                  {/* Right Image Display (md:col-span-5) */}
                  <div className="md:col-span-5 flex flex-col gap-4 h-full justify-between">
                    <div className="relative w-full aspect-square md:aspect-[4/5] bg-brand-bg border border-brand-border/40 overflow-hidden shadow-sm transition-theme group/img">
                      <Image
                        src={currentTab.image}
                        alt={currentTab.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover/img:scale-105 filter grayscale contrast-[1.1]"
                      />
                      
                      {/* Blueprint grid texture overlaid on image */}
                      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(28,30,33,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(28,30,33,0.03)_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] pointer-events-none" />
                      
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
                      
                      {/* Technical visual caption */}
                      <div className="absolute bottom-3 left-3 right-3 text-[#FAF8F5] font-sans text-[9.5px] leading-relaxed uppercase tracking-wider bg-[#1C1E21]/80 backdrop-blur-sm p-2 border border-black/20">
                        {currentTab.caption}
                      </div>
                    </div>

                    {/* Small layout details */}
                    <div className="hidden md:flex justify-between items-baseline font-mono text-[9px] text-brand-fg/30 uppercase tracking-widest select-none transition-theme">
                      <span>DOC_REF: DIAGNOSTIC.TAB</span>
                      <span>SECURE_ID: {activeTab.toUpperCase()}_04</span>
                    </div>
                  </div>

                </motion.div>
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
