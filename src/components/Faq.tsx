'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';

const themes = [
  { id: 'pricing', label: 'Pricing & Process' },
  { id: 'trust', label: 'Trust & Accuracy' },
  { id: 'expect', label: 'What to Expect' },
];

const faqs = [
  {
    id: 1,
    theme: 'pricing',
    question: 'Why does UrbanRoof charge a fee for inspections?',
    answer: 'Standard contractors offer free estimates because their goal is to sell labor and markups on materials. UrbanRoof sends certified, salaried structural and civil engineers who do not work on contractor commissions. The fee covers the engineer’s professional time, usage of high-end diagnostic sensors (infrared cameras, ultrasonic wave monitors, moisture grids), and the generation of a legally authorized inspection report.',
  },
  {
    id: 2,
    theme: 'pricing',
    question: 'How does your pricing differ from typical waterproofing contractors?',
    answer: 'Typical contractors eyeballing a leak will recommend massive over-scoped treatments (e.g., breaking the entire terrace floor). Because we diagnose the precise entry path of water using sensors, we prescribe targeted remedies (like custom PU chemical injection ports). This prevents unnecessary demolition, saving our clients up to 40% on average contractor bills.',
  },
  {
    id: 3,
    theme: 'trust',
    question: 'How accurate is the leak diagnosis?',
    answer: 'We maintain a 98% accuracy rating. Our engineers combine physical masonry science with Non-Destructive Testing (NDT) instruments. Rather than guessing where water is pooling, we map moisture gradients inside concrete columns and ceilings using thermal imaging cameras (which see temperature drops caused by moisture) and acoustic trackers.',
  },
  {
    id: 4,
    theme: 'trust',
    question: 'Are your on-site inspectors qualified engineers?',
    answer: 'Yes, 100% of our on-site inspection teams are certified Civil and Structural Engineers. We do not dispatch general laborers or sales reps. Every inspector is trained in concrete chemistry, moisture analytics, and NDT equipment calibration.',
  },
  {
    id: 5,
    theme: 'expect',
    question: 'What is included in the final Diagnostic Report?',
    answer: 'You receive a detailed, CAD-mapped document detailing the thermal scan anomalies, moisture levels at various nodes, identified capillary root causes, structural load warnings, and a highly specific Bill-of-Quantities (BOQ). This BOQ lists the exact chemicals, processes, and areas requiring treatment, which you can use to hire any contractor or work directly with our engineering division.',
  },
  {
    id: 6,
    theme: 'expect',
    question: 'Do you execute the waterproofing treatment yourself?',
    answer: 'Yes. While our diagnostic reports are completely independent and can be handed to any third-party contractor, we also run a specialized, ISO-certified waterproofing treatment division. If you choose to execute repairs with UrbanRoof, we manage the entire project, audit raw materials, and underwrite structural and waterproofing warranties for up to 10 years.',
  },
];

export default function Faq() {
  const [activeTheme, setActiveTheme] = useState('pricing');
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const filteredFaqs = faqs.filter((faq) => faq.theme === activeTheme);

  const toggleAccordion = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 relative w-full bg-brand-bg transition-theme select-none border-b border-brand-border/60">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--grid-color)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-color)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Tabbed Accordion Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Header & Categories - Left Column (lg:col-span-4) */}
          <div className="lg:col-span-4 flex flex-col gap-6 lg:sticky lg:top-28">
            <div className="inline-flex items-center gap-2 px-3 py-1 border border-brand-terracotta/25 bg-brand-terracotta/5 text-brand-terracotta text-[10px] font-bold uppercase tracking-widest w-fit transition-theme">
              <span>Customer Knowledge Base</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-normal text-brand-fg leading-none transition-theme">
              Frequently Asked Questions
            </h2>
            <p className="text-xs text-brand-fg/60 font-sans font-light leading-relaxed max-w-sm transition-theme">
              We address trust, structural diagnostic testing, and pricing transparency openly.
            </p>

            {/* Selector list */}
            <div className="flex flex-col gap-1.5 border-t border-brand-border/40 pt-6 mt-4 max-w-xs transition-theme">
              <span className="font-sans text-[9.5px] text-brand-fg/40 uppercase tracking-widest mb-2 block font-bold transition-theme">
                Categories
              </span>
              {themes.map((theme) => {
                const isSelected = activeTheme === theme.id;
                return (
                  <button
                    key={theme.id}
                    onClick={() => {
                      setActiveTheme(theme.id);
                      setExpandedId(null);
                    }}
                    className={`px-3 py-2 border text-[10px] font-bold uppercase tracking-widest text-left transition-all duration-300 cursor-none rounded-none ${
                      isSelected
                        ? 'bg-brand-terracotta text-[#FAF8F5] border-brand-terracotta shadow-[0_0_15px_rgba(179,71,41,0.05)]'
                        : 'bg-brand-card/30 border-brand-border/40 text-brand-fg/60 hover:text-brand-fg hover:border-brand-border/80'
                    } transition-theme`}
                  >
                    {theme.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Minimal Line Accordions - Right Column (lg:col-span-8) */}
          <div className="lg:col-span-8 flex flex-col gap-0 border-t border-brand-border/60 transition-theme">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTheme}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col gap-0"
              >
                {filteredFaqs.map((faq) => {
                  const isExpanded = expandedId === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className="border-b border-brand-border/60 py-5 transition-all duration-300 transition-theme"
                    >
                      <button
                        onClick={() => toggleAccordion(faq.id)}
                        className="w-full py-2.5 flex items-center justify-between text-left cursor-none gap-4 text-xs font-bold uppercase tracking-wide text-brand-fg/80 hover:text-brand-fg transition-theme"
                      >
                        <span className="font-display tracking-wider leading-snug font-normal transition-theme">{faq.question}</span>
                        
                        {/* Micro-interaction: rotatable Plus icon representing open/close state */}
                        <motion.div
                          animate={{ rotate: isExpanded ? 45 : 0 }}
                          transition={{ duration: 0.25, ease: 'easeOut' }}
                          className="text-brand-terracotta flex-shrink-0 transition-theme"
                        >
                          <Plus size={13} />
                        </motion.div>
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: 'easeInOut' }}
                            className="overflow-hidden"
                          >
                            <div className="pb-4 pt-3 text-xs text-brand-fg/60 font-sans font-light leading-relaxed transition-theme">
                              {faq.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
