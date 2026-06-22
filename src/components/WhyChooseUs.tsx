/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { WHY_CHOOSE_US } from '../data';
import { Compass, Sparkles, GraduationCap, Cpu, Sliders, Award } from 'lucide-react';

export default function WhyChooseUs() {
  
  // Icon mapper
  const getIcon = (name: string) => {
    switch (name) {
      case 'Compass':
        return <Compass size={22} className="text-gold" />;
      case 'Sparkles':
        return <Sparkles size={22} className="text-gold" />;
      case 'GraduationCap':
        return <GraduationCap size={22} className="text-gold" />;
      case 'Cpu':
        return <Cpu size={22} className="text-gold" />;
      case 'Sliders':
        return <Sliders size={22} className="text-gold" />;
      case 'Award':
        return <Award size={22} className="text-gold" />;
      default:
        return <Sparkles size={22} className="text-gold" />;
    }
  };

  return (
    <section 
      id="why-us" 
      className="bg-[#F7F7F5] pt-32 pb-24 relative overflow-hidden"
    >
      {/* Decorative architectural layout measurements in background */}
      <div className="absolute top-10 right-10 flex flex-col items-end opacity-20 pointer-events-none">
        <span className="text-[10px] font-mono tracking-widest text-[#111111] uppercase font-bold">GRID ACCENTUATION S-11</span>
        <span className="text-[9px] font-mono text-gray-500">SCALE: 1:25</span>
      </div>

      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Header Block */}
        <div className="flex flex-col items-center text-center gap-4 mb-20 max-w-3xl mx-auto">
          <span className="font-mono text-[11px] font-semibold tracking-widest uppercase text-gold">— BRAND TRUST</span>
          <h2 className="font-sans font-medium text-[#111111] leading-[1.05] tracking-[-0.04em] text-[40px] sm:text-[48px] md:text-[54px]">
            Why Architects And Designers <br />
            <span className="italic font-serif text-[#111111]/90 pr-1">Trust Emergex</span>
          </h2>
          <p className="font-sans text-gray-500 font-light text-base leading-relaxed">
            We operate at the intersection of structural engineering, lighting optics, and aesthetic luxury, bridging structural layouts with calculations.
          </p>
        </div>

        {/* Features Glassmorphism Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {WHY_CHOOSE_US.map((item, i) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              whileHover={{ 
                y: -6, 
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                boxShadow: '0 25px 50px -12px rgba(212, 175, 55, 0.12)' 
              }}
              key={item.id}
              className="glass-morphism bg-white/60 hover:bg-white rounded-[24px] p-8 border border-white/50 hover:border-gold/30 transition-all duration-500 flex flex-col items-start text-left group"
            >
              {/* Highlight Circle icon */}
              <div className="w-12 h-12 rounded-2xl bg-white border border-black/5 shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-gold/30 transition-all duration-300">
                {getIcon(item.iconName)}
              </div>

              <h3 className="font-sans text-lg font-semibold text-[#111111] mb-3 tracking-tight group-hover:text-gold transition-colors">
                {item.title}
              </h3>

              <p className="font-sans text-gray-500 text-xs leading-[1.7] font-light">
                {item.description}
              </p>

              {/* Decorative engineering design vector bottom-right inside card */}
              <div className="mt-8 flex justify-between items-center w-full border-t border-black/5 pt-4 opacity-30 group-hover:opacity-80 transition-opacity duration-300">
                <span className="text-[9px] font-mono text-gray-400">EMX-FIXTURE-ENG</span>
                <span className="text-[9px] font-mono text-gold font-bold">APPROVED ✔</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Direct WhatsApp consultancy line badge */}
        <div className="mt-16 text-center">
          <p className="text-xs text-gray-400 font-mono tracking-widest uppercase">
            CONNECT WITH A PROJECT SPECIFICATION ENGINEER DIRECTLY FOR SCHEDULING
          </p>
          <div className="mt-3 inline-flex items-center gap-2 text-sm text-[#111111] font-medium hover:text-gold transition-colors cursor-pointer"
               onClick={() => window.open('https://wa.me/919497453210', '_blank')}>
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Active WhatsApp Hot-Line: +91 9497 453 210</span>
          </div>
        </div>

      </div>
    </section>
  );
}
