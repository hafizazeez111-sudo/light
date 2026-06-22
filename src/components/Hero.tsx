/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowUpRight, Award, Compass, Play, Sparkles } from 'lucide-react';

interface HeroProps {
  onOpenConsultation: () => void;
  onViewPortfolio: () => void;
}

export default function Hero({ onOpenConsultation, onViewPortfolio }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Parallax scroll effects
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 800], [0, 150]);
  const textY = useTransform(scrollY, [0, 800], [0, -100]);
  const opacityFade = useTransform(scrollY, [0, 600], [1, 0]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      setMousePosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
    }
    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, []);

  return (
    <section
      ref={containerRef}
      id="home"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative min-h-[95vh] lg:min-h-screen flex items-center justify-center overflow-hidden bg-[#F7F7F5] pt-24 pb-16"
    >
      {/* Decorative vertical grid coordinate metric lines */}
      <div className="absolute top-0 left-[12%] w-[1px] h-full bg-black/5 pointer-events-none z-10" />
      <div className="absolute top-0 right-[12%] w-[1px] h-full bg-black/5 pointer-events-none z-10" />

      {/* Modern dot-pattern grid from design guidelines */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(#111111_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.04] pointer-events-none" />
      
      {/* Modern gradient halos */}
      <div className="absolute -top-20 -right-20 w-[400px] h-[400px] bg-[#D4AF37]/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-20 left-[40%] w-[300px] h-[300px] bg-white blur-[80px] rounded-full opacity-60 pointer-events-none" />

      {/* Interactive mouse flashlight glow effect mimicking direct light beam placement */}
      {isHovered && (
        <div
          className="absolute pointer-events-none z-10 w-[450px] h-[450px] rounded-full blur-[90px] bg-gold/15 transition-all duration-300 transform -translate-x-1/2 -translate-y-1/2 md:block hidden"
          style={{
            left: mousePosition.x,
            top: mousePosition.y,
          }}
        />
      )}

      {/* Hero Content Grid */}
      <div className="relative z-20 w-full max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left side: Luxury Bold Copywriting (7 columns) */}
        <motion.div 
          style={{ y: textY }}
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col items-start text-left"
        >
          {/* Tagline section matching design html exactly */}
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-[1px] bg-[#D4AF37]"></span>
            <span className="text-[11px] font-bold tracking-[0.3em] text-[#D4AF37] uppercase font-mono">
              Architectural Lighting Solutions
            </span>
          </div>

          {/* Main Heading styled to Bold Typography exact requirements */}
          <h1 className="text-[52px] sm:text-[68px] md:text-[82px] lg:text-[88px] xl:text-[96px] font-medium leading-[0.93] tracking-[-0.04em] mb-8 text-[#111111]">
            Transforming <br/>
            <span className="italic font-serif text-[#111111]/90 pr-2">Spaces</span> Through <br/>
            <span className="text-[#D4AF37]">Light.</span>
          </h1>

          {/* Luxury Description */}
          <p className="text-base sm:text-lg text-gray-500 leading-relaxed max-w-[540px] mb-10 font-sans font-light">
            Premium lighting design, CAD-based system planning, and bespoke architectural solutions for high-end commercial showrooms and luxury residential projects.
          </p>

          {/* CTA Buttons Row */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={onViewPortfolio}
              className="group bg-[#D4AF37] text-[#111111] font-bold px-10 py-5 rounded-full flex items-center gap-3 shadow-lg shadow-[#D4AF37]/25 hover:bg-[#111111] hover:text-white transition-all duration-300 transform active:scale-95 cursor-pointer"
            >
              <span>View Portfolio</span>
              <ArrowUpRight 
                size={16} 
                className="transition-transform duration-300 group-hover:rotate-45"
              />
            </button>

            <button
              onClick={onOpenConsultation}
              className="border border-[#111111] text-[#111111] font-bold px-10 py-5 rounded-full hover:bg-[#111111] hover:text-white transition-all duration-300 active:scale-95 cursor-pointer"
            >
              Get Consultation
            </button>
          </div>

          {/* Scroll Down Hint with dynamic physics hover animations */}
          <motion.div 
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="flex items-center gap-3 mt-14 text-[#111111] cursor-pointer group"
            onClick={() => {
              const aboutSec = document.getElementById('about');
              if (aboutSec) aboutSec.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <div className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center group-hover:border-gold transition-colors duration-300">
              <ArrowDown size={14} className="text-gray-700 group-hover:text-gold" />
            </div>
            <span className="text-[10px] font-mono tracking-widest uppercase text-gray-400 group-hover:text-gold transition-colors">
              SCROLL FOR APERTURE
            </span>
          </motion.div>
        </motion.div>

        {/* Right side: Interactive Showcase from Design guidelines (5 columns) */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 relative flex flex-col justify-center"
        >
          {/* Main Showcase frame */}
          <div className="relative w-full aspect-[4/5] rounded-[32px] overflow-hidden shadow-2xl border border-white/50 bg-[#1A1A1A]">
            <img
              src="/src/assets/images/emergex_hero_lighting_1782115459518.jpg"
              alt="Lumina Private Estate"
              className="absolute inset-0 w-full h-full object-cover brightness-[0.45] contrast-[1.05] transition-transform duration-700 hover:scale-105"
              referrerPolicy="no-referrer"
            />
            
            {/* Fine vector layout elements from design theme */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-[#D4AF37] to-transparent opacity-30 blur-[2px]"></div>
              <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-20 blur-[2px]"></div>
              <div className="absolute w-[200%] h-[1px] bg-[#D4AF37]/30 rotate-45 blur-[1px]"></div>
              <div className="absolute w-[200%] h-[1px] bg-white/20 -rotate-45"></div>
            </div>

            {/* Bottom Project overlay label */}
            <div className="absolute inset-x-0 bottom-0 p-8 md:p-10 bg-gradient-to-t from-black via-black/40 to-transparent flex flex-col text-left">
              <div className="text-[10px] tracking-widest uppercase mb-2 text-white/50 font-mono">Current Project Showcase</div>
              <div className="text-2xl font-serif italic mb-1 text-white font-light">Lumina Private Estate</div>
              <div className="text-[9px] tracking-[0.2em] uppercase text-gold font-mono">Trivandrum • 2024 Audit</div>
            </div>
          </div>

          {/* Absolute Overlapping Stat Frame */}
          <div className="absolute -right-6 top-1/2 -translate-y-1/2 md:block hidden">
            <div className="bg-white/90 backdrop-blur-2xl border border-white/40 p-8 rounded-3xl shadow-xl w-48 text-left">
              <div className="text-4xl font-sans font-medium text-[#111111] mb-1 tracking-tight">100+</div>
              <div className="text-[10px] font-bold tracking-widest text-[#D4AF37] uppercase mb-4">Projects</div>
              <div className="text-xs text-gray-600 leading-tight font-medium">
                Commercial & Luxury Residential Lighting Expertise.
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
