/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Compass, Boxes, Home, RefreshCw, FileText, ChevronRight, Check, X, ShieldAlert, Zap } from 'lucide-react';
import { SERVICES } from '../data';
import { Service } from '../types';

export default function ServicesSection() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  // Dynamic icon mapper matching the iconName fields in data.ts
  const getIcon = (name: string) => {
    switch (name) {
      case 'Sparkles':
        return <Sparkles size={24} className="text-[#D4AF37]" />;
      case 'Compass':
        return <Compass size={24} className="text-[#D4AF37]" />;
      case 'Boxes':
        return <Boxes size={24} className="text-[#D4AF37]" />;
      case 'Home':
        return <Home size={24} className="text-[#D4AF37]" />;
      case 'RefreshCw':
        return <RefreshCw size={24} className="text-[#D4AF37]" />;
      case 'FileText':
        return <FileText size={24} className="text-[#D4AF37]" />;
      default:
        return <Sparkles size={24} className="text-[#D4AF37]" />;
    }
  };

  return (
    <section 
      id="services" 
      className="bg-[#F7F7F5] pt-32 pb-24 relative overflow-hidden"
    >
      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col items-start gap-3 mb-16 md:mb-20">
          <div className="flex items-center gap-3">
            <span className="font-mono font-medium text-xs tracking-widest text-[#D4AF37] border-b border-[#D4AF37]">02</span>
            <span className="font-sans text-[11px] font-mono tracking-widest uppercase text-gray-500">Our Services</span>
          </div>
          
          <h2 className="font-sans font-medium text-[#111111] leading-[1.05] tracking-[-0.04em] text-[40px] sm:text-[54px] md:text-[64px]">
            Comprehensive <span className="italic font-serif text-[#111111]/90 pr-2">Lighting</span> Solutions.<br />
            <span className="text-[#D4AF37] font-light">Calculated to scale.</span>
          </h2>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES.map((service, i) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              whileHover={{ y: -8, boxShadow: '0 20px 40px -15px rgba(0,0,0,0.06)' }}
              key={service.id}
              onClick={() => setSelectedService(service)}
              className="bg-white rounded-[24px] p-8 border border-black/5 hover:border-gold/30 transition-all duration-300 flex flex-col justify-between items-start group cursor-pointer"
            >
              <div>
                {/* Icon Circle */}
                <div className="w-12 h-12 bg-[#F7F7F5] rounded-2xl flex items-center justify-center mb-6 group-hover:bg-gold/15 transition-colors duration-300">
                  {getIcon(service.iconName)}
                </div>

                <h3 className="font-sans text-xl font-medium text-[#111111] mb-3 tracking-tight group-hover:text-gold transition-colors duration-300">
                  {service.title}
                </h3>

                <p className="font-sans text-gray-500 text-sm leading-relaxed font-light mb-6">
                  {service.description}
                </p>
              </div>

              {/* View details button line */}
              <button className="flex items-center gap-1 text-[11px] font-mono font-medium tracking-widest text-[#111111] uppercase group-hover:text-gold transition-colors mt-auto pt-2">
                <span>View Details</span>
                <ChevronRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Interactive service specs blueprint banner at bottom */}
        <div className="mt-16 bg-white rounded-3xl p-8 border border-black/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
              <Zap size={18} className="text-gold" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#111111]">Need a customized light-extraction simulation?</h4>
              <p className="text-xs text-gray-500 font-light">We offer DIALux software rendering as part of our initial conceptual packages.</p>
            </div>
          </div>
          <a
            href="#contact"
            className="text-[12px] font-mono tracking-widest uppercase font-semibold border-b-2 border-gold hover:text-gold transition-colors block shrink-0"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            REQUEST PLANNING SAMPLE
          </a>
        </div>
      </div>

      {/* Services Detail Blueprint Drawer Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#0A0A0A]/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 30 }}
              transition={{ type: 'spring', damping: 25 }}
              className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl border border-black/15 flex flex-col max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header block with technical coordinates */}
              <div className="p-6 sm:p-8 bg-gradient-to-r from-gold/10 to-[#F7F7F5] border-b border-black/5 flex items-center justify-between relative">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center border border-black/5">
                    {getIcon(selectedService.iconName)}
                  </div>
                  <div>
                    <span className="text-[9px] font-mono tracking-widest text-[#D4AF37] uppercase">EMERGEX TECHNICAL CARD</span>
                    <h3 className="text-xl font-medium text-[#111111] tracking-tight">{selectedService.title}</h3>
                  </div>
                </div>
                
                <button 
                  onClick={() => setSelectedService(null)}
                  className="w-8 h-8 rounded-full border border-black/10 flex items-center justify-center text-gray-400 hover:text-[#111111] hover:bg-black/5 transition-all cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Body Content with scroll */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
                <div>
                  <h4 className="text-[10px] font-mono text-gray-400 tracking-widest uppercase mb-1">— DESCRIPTION</h4>
                  <p className="font-sans text-gray-700 text-sm leading-[1.8] font-light">
                    {selectedService.longDescription}
                  </p>
                </div>

                {/* Key Deliverables Bullet Points */}
                <div>
                  <h4 className="text-[10px] font-mono text-gray-400 tracking-widest uppercase mb-3">— KEY SCOPE OF DELIVERABLES</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedService.keyPoints.map((point, index) => (
                      <div key={index} className="flex gap-2.5 items-start">
                        <div className="w-5 h-5 rounded-full bg-gold/10 flex items-center justify-center shrink-0 mt-0.5">
                          <Check size={12} className="text-gold" />
                        </div>
                        <span className="text-xs text-gray-600 font-light font-sans">{point}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technical Protocols and Computations */}
                <div className="pt-5 border-t border-gray-100">
                  <h4 className="text-[10px] font-mono text-gray-400 tracking-widest uppercase mb-3">— CAD WORKFLOW & TECHNICAL SPECS</h4>
                  <div className="bg-[#F7F7F5] rounded-2xl p-4 sm:p-5 border border-black/5 space-y-2.5">
                    {selectedService.technicalAspects.map((aspect, idx) => (
                      <div key={idx} className="flex items-center gap-3 text-xs text-gray-700 font-mono">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                        <span>{aspect}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom bar Consultation request */}
              <div className="p-6 bg-[#F7F7F5]/50 border-t border-black/5 flex flex-col sm:flex-row gap-4 justify-between items-center">
                <span className="text-xs text-gray-500 font-sans font-light">Full compliance certification on delivery.</span>
                <button
                  onClick={() => {
                    setSelectedService(null);
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-[#111111] hover:bg-gold hover:text-[#111111] text-white px-5 py-2.5 rounded-full font-sans text-xs font-semibold tracking-wider uppercase transition-colors"
                >
                  ENQUIRE ABOUT THIS SERVICE
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
