/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TESTIMONIALS } from '../data';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

export default function TestimonialsSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-scroll loop
  const startTimer = () => {
    stopTimer();
    timerRef.current = setInterval(() => {
      handleNext();
    }, 6000);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  useEffect(() => {
    startTimer();
    return () => stopTimer();
  }, [currentIndex]);

  const handlePrev = () => {
    if (isAnimating) return;
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    if (isAnimating) return;
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const activeTest = TESTIMONIALS[currentIndex];

  return (
    <section 
      id="testimonials" 
      className="bg-white pt-32 pb-24 relative overflow-hidden"
    >
      {/* Visual luxury light source representation */}
      <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-gold/10 blur-[120px] pointer-events-none" />

      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center gap-3 mb-16 md:mb-20">
          <span className="font-mono text-[11px] font-semibold tracking-widest uppercase text-gold">— TESTIMONIALS</span>
          <h2 className="font-sans font-medium text-[#111111] leading-tight tracking-[-0.03em] text-[clamp(2.2rem,4vw,3.5rem)]">
            Client Experiences
          </h2>
          <p className="font-sans text-gray-500 font-light text-sm max-w-lg mt-2">
            Read what award-winning principal architects, builders, and elite homeowners say about working with our lighting design squad.
          </p>
        </div>

        {/* Outer Slider deck */}
        <div className="max-w-4xl mx-auto relative px-4 md:px-12">
          
          <AnimatePresence mode="wait" onExitComplete={() => setIsAnimating(false)}>
            <motion.div
              key={activeTest.id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              onAnimationStart={() => setIsAnimating(true)}
              onAnimationComplete={() => setIsAnimating(false)}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="glass-morphism bg-zinc-50 rounded-[32px] p-8 md:p-14 border border-black/5 shadow-2xl relative text-left"
            >
              {/* Backplane massive Quote graphic for beauty */}
              <Quote 
                size={140} 
                className="absolute top-4 right-10 text-gold/5 pointer-events-none z-0" 
              />

              <div className="relative z-10 space-y-6">
                
                {/* Visual rating stars */}
                <div className="flex items-center gap-1">
                  {[...Array(activeTest.rating)].map((_, i) => (
                    <Star key={i} size={15} className="fill-gold text-gold" />
                  ))}
                  <span className="text-[10px] text-gray-400 font-mono tracking-wider ml-2">5.0 SCORE</span>
                </div>

                {/* Big quoted text */}
                <p className="font-sans text-xl md:text-2xl font-light text-gray-800 leading-relaxed font-serif italic tracking-wide">
                  "{activeTest.quote}"
                </p>

                {/* Author profile block */}
                <div className="pt-6 border-t border-black/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h4 className="text-base font-semibold text-[#111111] font-sans">
                      {activeTest.author}
                    </h4>
                    <p className="text-xs text-gray-500 font-light font-sans uppercase tracking-widest mt-0.5">
                      {activeTest.role}
                    </p>
                  </div>

                  <div className="bg-gold/10 border border-gold/20 px-4 py-2 rounded-xl">
                    <p className="text-[9px] font-mono text-gray-400 uppercase tracking-widest">PROJECT ASSIGNED</p>
                    <p className="text-xs font-semibold text-[#111111]">{activeTest.projectAssociated}</p>
                  </div>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slider trigger arrows left & right */}
          <div className="flex justify-center md:justify-between items-center gap-4 mt-8 md:mt-0 md:absolute md:top-1/2 md:-translate-y-1/2 md:left-0 md:right-0 md:w-full md:pointer-events-none">
            <button
              onClick={handlePrev}
              onMouseEnter={stopTimer}
              onMouseLeave={startTimer}
              className="w-12 h-12 rounded-full bg-white border border-black/10 hover:border-gold hover:text-gold shadow-lg flex items-center justify-center transition-all cursor-pointer pointer-events-auto"
            >
              <ChevronLeft size={18} />
            </button>
            
            <button
              onClick={handleNext}
              onMouseEnter={stopTimer}
              onMouseLeave={startTimer}
              className="w-12 h-12 rounded-full bg-white border border-black/10 hover:border-gold hover:text-gold shadow-lg flex items-center justify-center transition-all cursor-pointer pointer-events-auto"
            >
              <ChevronRight size={18} />
            </button>
          </div>

        </div>

        {/* Sliding dot indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {TESTIMONIALS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentIndex === idx ? 'w-8 bg-gold' : 'w-2 bg-gray-200'
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
