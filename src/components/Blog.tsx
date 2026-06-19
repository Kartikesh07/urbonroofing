'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const categories = ['All', 'Waterproofing Tech', 'Dampness Diagnosis', 'Monsoon Guides'];

const posts = [
  {
    id: 1,
    title: 'The Chemistry of Concrete Sickness & Decay',
    category: 'Dampness Diagnosis',
    date: 'June 12, 2026',
    readTime: '6 min read',
    image: '/leak-before.png',
    desc: 'Understanding carbonation, rebar oxidation, and how capillary rise disintegrates concrete load-bearing beams if left untreated.',
  },
  {
    id: 2,
    title: 'Non-Destructive Thermal vs Acoustic Scans',
    category: 'Waterproofing Tech',
    date: 'May 28, 2026',
    readTime: '8 min read',
    image: '/engineer-inspect.png',
    desc: 'An engineering review of acoustic pulse-echo pipeline mapping and thermal imaging overlays to locate deep wall dampness.',
  },
  {
    id: 3,
    title: 'Monsoon Proofing: Pune & Mumbai Preps',
    category: 'Monsoon Guides',
    date: 'May 15, 2026',
    readTime: '5 min read',
    image: '/hero-monsoon.png',
    desc: 'A checklist of critical structural measures Maharashtra homeowners should enforce before the heavy monsoon cycles hit.',
  },
  {
    id: 4,
    title: 'Hydrostatic Pressures in Basement Walls',
    category: 'Waterproofing Tech',
    date: 'April 20, 2026',
    readTime: '7 min read',
    image: '/leak-after.png',
    desc: 'Analyzing water tables, negative-side crystalline treatments, and mechanical pressure reliefs for basement concrete slabs.',
  },
];

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 400);
    return () => clearTimeout(timer);
  }, [activeCategory]);

  const filteredPosts = activeCategory === 'All' 
    ? posts 
    : posts.filter((p) => p.category === activeCategory);

  return (
    <section id="blogs" className="py-24 relative w-full bg-brand-bg transition-theme border-b border-brand-border/60 select-none">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--grid-color)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-color)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Heading & Category Index (lg:col-span-4) */}
          <div className="lg:col-span-4 flex flex-col gap-6 lg:sticky lg:top-28">
            <div className="inline-flex items-center gap-2 px-3 py-1 border border-brand-terracotta/25 bg-brand-terracotta/5 text-brand-terracotta text-[10px] font-bold uppercase tracking-widest w-fit transition-theme">
              <span>Engineering Insights</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-normal text-brand-fg leading-none transition-theme">
              The Structural Journal
            </h2>
            <p className="text-xs text-brand-fg/60 font-sans font-light leading-relaxed max-w-sm transition-theme">
              Technical diagnostics guidance on structural health monitoring, waterproofing chemistry, and leakage mapping compiled by our civil engineering desk.
            </p>

            {/* Category Selectors */}
            <div className="flex flex-col gap-1.5 border-t border-brand-border/40 pt-6 mt-4 max-w-xs transition-theme">
              <span className="font-sans text-[9.5px] text-brand-fg/40 uppercase tracking-widest mb-2 block font-medium transition-theme">
                Categories
              </span>
              {categories.map((cat) => {
                const isSelected = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3 py-2 border text-[10px] font-bold uppercase tracking-widest text-left transition-all duration-300 cursor-none rounded-none ${
                      isSelected
                        ? 'bg-brand-terracotta text-[#FAF8F5] border-brand-terracotta shadow-[0_0_15px_rgba(179,71,41,0.05)]'
                        : 'bg-brand-card/30 border-brand-border/40 text-brand-fg/60 hover:text-brand-fg hover:border-brand-border/80'
                    } transition-theme`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Editorial Article grid (lg:col-span-8) */}
          <div className="lg:col-span-8 border-t border-brand-border/60 transition-theme pt-6">
            <AnimatePresence mode="popLayout">
              {isLoading ? (
                // Skeleton loading grid
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {Array.from({ length: 2 }).map((_, idx) => (
                    <div
                      key={`skeleton-${idx}`}
                      className="border border-brand-border/40 bg-brand-card/30 p-5 flex flex-col gap-3 animate-pulse rounded-none"
                    >
                      <div className="w-full h-48 bg-brand-border/40" />
                      <div className="flex justify-between mt-2">
                        <div className="w-20 h-3 bg-brand-border/40" />
                        <div className="w-12 h-3 bg-brand-border/40" />
                      </div>
                      <div className="w-2/3 h-5 bg-brand-border/40 mt-1" />
                      <div className="w-full h-10 bg-brand-border/40" />
                    </div>
                  ))}
                </div>
              ) : (
                // Actual articles grid
                <motion.div
                  layout
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  {filteredPosts.map((post) => (
                    <motion.article
                      key={post.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.35 }}
                      className="border border-brand-border/60 bg-brand-card p-5 group flex flex-col justify-between hover:border-brand-terracotta hover:shadow-[0_0_20px_rgba(179,71,41,0.04)] transition-all duration-300 rounded-none transition-theme cursor-none"
                    >
                      <div>
                        {/* Image scale-on-hover container */}
                        <div className="relative w-full h-48 bg-brand-bg overflow-hidden border border-brand-border/40 transition-theme">
                          <Image
                            src={post.image}
                            alt={post.title}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 30vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105 filter grayscale contrast-[1.1]"
                          />
                          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(28,30,33,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(28,30,33,0.02)_1px,transparent_1px)] bg-[size:1rem_1rem] pointer-events-none" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60" />
                        </div>

                        {/* Meta information row */}
                        <div className="flex justify-between items-baseline font-sans text-[10px] text-brand-fg/40 font-bold uppercase tracking-wider mt-4 transition-theme">
                          <span className="text-brand-terracotta">{post.category}</span>
                          <span>{post.date}</span>
                        </div>

                        {/* Display Serif Title */}
                        <h3 className="font-display text-sm sm:text-base font-normal uppercase tracking-wide text-brand-fg group-hover:text-brand-terracotta transition-colors duration-300 leading-tight mt-3 mb-2 transition-theme">
                          {post.title}
                        </h3>

                        {/* Excerpt */}
                        <p className="text-[12px] text-brand-fg/60 leading-relaxed font-sans font-light mb-6 transition-theme">
                          {post.desc}
                        </p>
                      </div>

                      {/* Details row */}
                      <div className="flex justify-between items-center font-sans text-[10px] text-brand-fg/40 border-t border-brand-border/40 pt-4 mt-2 transition-theme">
                        <span>{post.readTime}</span>
                        <span className="flex items-center gap-1 font-bold text-brand-terracotta group-hover:text-brand-fg transition-colors">
                          READ ARTICLE <ArrowUpRight size={10} />
                        </span>
                      </div>
                    </motion.article>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
