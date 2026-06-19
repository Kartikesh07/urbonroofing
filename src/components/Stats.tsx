'use client';

import MeasuringTapeCounter from './ui/MeasuringTapeCounter';

interface StatItemProps {
  valueStr: string; // e.g., "50,000"
  suffix: string;   // e.g., "+"
  label: string;
  desc: string;
  index: string;
}

function StatItem({ valueStr, suffix, label, desc, index }: StatItemProps) {
  return (
    <div className="flex flex-col gap-5 p-8 md:p-12 relative flex-1 border-b md:border-b-0 md:border-r border-brand-border/60 last:border-b-0 last:border-r-0 transition-theme bg-transparent">
      {/* Index Tag */}
      <div className="font-sans text-[9.5px] text-brand-fg/30 uppercase tracking-widest transition-theme">
        <span>Chapter {index}</span>
      </div>

      {/* Numerical Data with Tape Counter */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center">
          <MeasuringTapeCounter value={valueStr} />
          {suffix && (
            <span className="text-brand-terracotta font-mono font-bold text-lg ml-1 select-none">
              {suffix}
            </span>
          )}
        </div>
        
        <span className="text-[11px] font-bold uppercase tracking-widest text-brand-fg/80 font-sans transition-theme">
          {label}
        </span>
      </div>

      {/* Description */}
      <p className="text-xs text-brand-fg/60 leading-relaxed font-sans font-light transition-theme">
        {desc}
      </p>
    </div>
  );
}

export default function Stats() {
  return (
    <section id="stats" className="relative w-full bg-brand-bg transition-theme border-b border-brand-border/60 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-stretch select-none">
        <StatItem
          index="01"
          valueStr="50,000"
          suffix="+"
          label="Moisture Audits Completed"
          desc="Engineered moisture audits and dampness profiles compiled across residential, commercial, and legacy structures."
        />
        <StatItem
          index="02"
          valueStr="7"
          suffix=""
          label="Indian Metros"
          desc="Full structural diagnostic operations located inside Pune, Mumbai, Delhi, Bengaluru, Hyderabad, Ahmedabad, and Chennai."
        />
        <StatItem
          index="03"
          valueStr="98"
          suffix="%"
          label="Diagnostic Precision"
          desc="Precise infrared moisture mapping locates the root damage source, preventing unnecessary labor and contractor bag markups."
        />
      </div>
    </section>
  );
}
