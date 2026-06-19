'use client';

import { Mail, Phone, MapPin, Globe } from 'lucide-react';

const cityLinks = [
  { name: 'Pune Hub', href: '#', service: 'Moisture Audits & Waterproofing Pune' },
  { name: 'Mumbai Hub', href: '#', service: 'Concrete Repair & Leak Scans Mumbai' },
  { name: 'Delhi NCR Hub', href: '#', service: 'Roof & Basement Crystalline Seals Delhi' },
  { name: 'Ahmedabad Hub', href: '#', service: 'Structural Surveys & Plaster Restorations Ahmedabad' },
  { name: 'Bengaluru Hub', href: '#', service: 'Dampness Mapping & Epoxy Grouting Bengaluru' },
  { name: 'Chennai Hub', href: '#', service: 'Terrace Waterproofing Barriers Chennai' },
  { name: 'Hyderabad Hub', href: '#', service: 'Slab Expansion Joint Treatment Hyderabad' },
  { name: 'Kochi Hub', href: '#', service: 'Monsoon Proofing Plaster Coatings Kochi' },
];

const sitemap = [
  { label: 'Inspection Home', href: '#home' },
  { label: 'Engineering Services', href: '#services' },
  { label: 'Our Methodology', href: '#process' },
  { label: 'Chartered Difference', href: '#why-us' },
  { label: 'Science Journal', href: '#blogs' },
  { label: 'Frequently Asked Questions', href: '#faq' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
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
    <footer className="relative w-full bg-brand-bg transition-theme border-t border-brand-border/60 py-16 overflow-hidden select-none">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--grid-color)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-color)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-12 gap-10">
        
        {/* Brand Column (md:col-span-4) */}
        <div className="md:col-span-4 flex flex-col gap-6">
          <div className="flex items-center gap-2.5">
            <span className="font-display font-bold text-lg tracking-wider text-brand-fg transition-theme">
              Urban<span className="font-light italic">Roof</span>
            </span>
          </div>

          <p className="text-[12px] text-brand-fg/50 leading-relaxed font-sans font-light max-w-sm transition-theme">
            UrbanRoof is India’s standard-setting building diagnostics and waterproofing engineering cell. Operating as the &ldquo;Doctor of Building & Construction,&rdquo; we diagnose root-causes using sensor NDT testing before applying certified treatments.
          </p>

          <div className="flex flex-col gap-2.5 font-sans text-[11px] text-brand-fg/60 transition-theme">
            <a href="tel:+919876543210" className="flex items-center gap-2 hover:text-brand-terracotta transition-colors cursor-none">
              <Phone size={10} className="text-brand-terracotta" />
              <span>+91 98765 43210</span>
            </a>
            <a href="mailto:support@urbanroof.in" className="flex items-center gap-2 hover:text-brand-terracotta transition-colors cursor-none">
              <Mail size={10} className="text-brand-terracotta" />
              <span>support@urbanroof.in</span>
            </a>
            <div className="flex items-center gap-2">
              <MapPin size={10} className="text-brand-terracotta" />
              <span>Pune HQ: Shivajinagar, Pune, MH 411005</span>
            </div>
          </div>

          {/* Social Links with Animated Hover Icons */}
          <div className="flex items-center gap-3 mt-2">
            <a href="#" className="w-8 h-8 rounded-full border border-brand-border/60 flex items-center justify-center text-brand-fg/50 hover:text-brand-terracotta hover:border-brand-terracotta transition-all duration-300 cursor-none bg-brand-card/25 transition-theme" aria-label="LinkedIn">
              <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
            </a>
            <a href="#" className="w-8 h-8 rounded-full border border-brand-border/60 flex items-center justify-center text-brand-fg/50 hover:text-brand-terracotta hover:border-brand-terracotta transition-all duration-300 cursor-none bg-brand-card/25 transition-theme" aria-label="Instagram">
              <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a href="#" className="w-8 h-8 rounded-full border border-brand-border/60 flex items-center justify-center text-brand-fg/50 hover:text-brand-terracotta hover:border-brand-terracotta transition-all duration-300 cursor-none bg-brand-card/25 transition-theme" aria-label="YouTube">
              <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
              </svg>
            </a>
          </div>
        </div>

        {/* Sitemap Column (md:col-span-3) */}
        <div className="md:col-span-3 flex flex-col gap-4">
          <span className="font-sans text-[10px] uppercase tracking-widest text-brand-terracotta font-bold block border-b border-brand-border/40 pb-2 transition-theme">
            Site Index
          </span>
          <nav className="flex flex-col gap-2.5">
            {sitemap.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleSmoothScroll(e, item.href.substring(1))}
                className="text-[11px] text-brand-fg/60 hover:text-brand-terracotta transition-colors cursor-none uppercase tracking-wider font-bold transition-theme"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* SEO Cities Column (md:col-span-5) */}
        <div className="md:col-span-5 flex flex-col gap-4">
          <span className="font-sans text-[10px] uppercase tracking-widest text-brand-terracotta font-bold block border-b border-brand-border/40 pb-2 transition-theme">
            Hub Directory
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
            {cityLinks.map((city) => (
              <div key={city.name} className="flex flex-col gap-0.5 border-l border-brand-border/60 pl-3 transition-theme">
                <span className="text-[11px] font-bold text-brand-fg/80 uppercase transition-theme">{city.name}</span>
                <a
                  href={city.href}
                  title={city.service}
                  className="text-[10.5px] font-sans font-light text-brand-fg/40 hover:text-brand-terracotta leading-relaxed transition-colors cursor-none transition-theme"
                >
                  {city.service}
                </a>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 border-t border-brand-border/40 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-[10.5px] text-brand-fg/40 transition-theme">
        <div>
          &copy; {currentYear} URBANROOF TECH PVT LTD. ALL RIGHTS RESERVED.
        </div>

        {/* Closing micro-CTA */}
        <div className="text-center text-[10px] uppercase tracking-widest text-brand-fg/40 hidden md:block transition-theme select-none">
          Doctor of Building & Construction &trade;
        </div>
        
        {/* Status indicator */}
        <div className="flex items-center gap-2 text-brand-terracotta font-bold transition-theme">
          <Globe size={10} className="animate-pulse" />
          <span>All Regional Hubs Certified</span>
        </div>
      </div>
    </footer>
  );
}
