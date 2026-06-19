'use client';

import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';

// Import Custom Rebuild Components
import SmoothScroll from '@/components/SmoothScroll';
import CustomCursor from '@/components/CustomCursor';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import Services from '@/components/Services';
import Process from '@/components/Process';
import WhyChooseUs from '@/components/WhyChooseUs';
import Blog from '@/components/Blog';
import Faq from '@/components/Faq';
import CtaBand from '@/components/CtaBand';
import Footer from '@/components/Footer';
import BookingForm from '@/components/BookingForm';

export default function Home() {
  const [isBookOpen, setIsBookOpen] = useState(false);

  const openBooking = () => setIsBookOpen(true);
  const closeBooking = () => setIsBookOpen(false);

  return (
    <SmoothScroll>
      {/* Premium custom mouse cursor for desktop screens */}
      <CustomCursor />

      {/* Persistent global sticky navigation */}
      <Header onBookClick={openBooking} />

      <main className="flex-1 w-full">
        {/* Viewport Hero in elegant editorial layout */}
        <Hero onBookClick={openBooking} />

        {/* Minimal stats columns separated by fine rules */}
        <Stats />

        {/* Asymmetric services grid with before/after comparative visor */}
        <Services />

        {/* Scroll-pinned 3-step restoration timeline */}
        <Process />

        {/* Editorial specifications block outlining capabilities */}
        <WhyChooseUs />

        {/* Structural Science Journal stream */}
        <Blog />

        {/* Accordions resolving objections & pricing transparency */}
        <Faq />

        {/* Premium weather-resilient action banner */}
        <CtaBand onBookClick={openBooking} />
      </main>

      {/* Structured sitemap and local directory footer */}
      <Footer />

      {/* Lead generation schedule form modal */}
      <AnimatePresence>
        {isBookOpen && (
          <BookingForm isOpen={isBookOpen} onClose={closeBooking} />
        )}
      </AnimatePresence>
    </SmoothScroll>
  );
}

