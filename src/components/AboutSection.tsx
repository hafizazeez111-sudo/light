/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Check, Compass, Box, Home, Shield, Award } from 'lucide-react';

export default function AboutSection() {
  const stats = [
    { value: '100+', label: 'Premium Projects Completed', desc: 'Bespoke spaces custom illuminated' },
    { value: 'CAD', label: 'Detailed Micro Layout Planning', desc: 'AutoCAD & DIALux certified drawings' },
    { value: 'CRI 95+', label: 'Elite Spectrum Color Rendering', desc: 'True natural pigments represented' },
    { value: '0.1%', label: 'Flicker-Free Driver Performance', desc: 'Ultimate eye-comfort compliance' },
  ];

  return (
    <section 
      id="about" 
      className="bg-white pt-32 pb-24 relative overflow-hidden"
    >
      {/* Decorative vertical coordinates to enhance architectural draft aesthetic */}
      <div className="absolute top-24 left-10 hidden xl:flex flex-col items-center gap-2 pointer-events-none">
        <span className="text-[9px] font-mono tracking-widest text-gray-300 uppercase rotate-90 origin-left mt-8">LAT. 8.5241° N</span>
        <div className="w-[1px] h-32 bg-gray-100" />
      </div>

      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header with Badge */}
        <div className="flex flex-col items-start gap-3 mb-16 md:mb-20">
          <div className="flex items-center gap-3">
            <span className="font-mono font-medium text-xs tracking-widest text-[#D4AF37] border-b border-[#D4AF37]">01</span>
            <span className="font-sans text-[11px] font-mono tracking-widest uppercase text-gray-400">About Emergex</span>
          </div>
          
          <h2 className="font-sans font-medium text-[#111111] leading-[1.05] tracking-[-0.04em] text-[40px] sm:text-[54px] md:text-[64px]">
            Lighting <span className="italic font-serif text-[#111111]/90 pr-2">Spaces.</span><br />
            <span className="text-[#D4AF37] font-light">Elevating Experiences.</span>
          </h2>
        </div>

        {/* Brand layout grid (Text Left, Image Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Block: Creative text and content */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            <div className="space-y-6">
              <h3 className="font-sans text-2xl font-light text-gray-900 tracking-tight leading-relaxed">
                We believe that light is the invisible material that sculpts form, evokes luxury, and defines structural reality.
              </h3>
              
              <p className="font-sans text-gray-600 text-[15px] leading-[1.8] font-light">
                At Emergex Architectural Lighting, we specialize in creating lighting environments that enhance architecture, elevate user experience, and bring spaces to life.
              </p>
              
              <p className="font-sans text-gray-600 text-[15px] leading-[1.8] font-light">
                Through detailed CAD-based planning, spatial light calculations, and premium custom fixture integrations, we guarantee that every project achieves perfect visual comfort, zero glare fatigue, and exquisite architectural presence.
              </p>
            </div>

            {/* Quick Pillars list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-gold/15 flex items-center justify-center mt-0.5 shrink-0">
                  <Check size={12} className="text-gold" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-900">Commercial Lighting</h4>
                  <p className="text-xs text-gray-500 font-light">Retail, Hospitality, Galleries</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-gold/15 flex items-center justify-center mt-0.5 shrink-0">
                  <Check size={12} className="text-gold" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-900">Residential Lighting</h4>
                  <p className="text-xs text-gray-500 font-light">Private Luxury Villas & Estates</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-gold/15 flex items-center justify-center mt-0.5 shrink-0">
                  <Check size={12} className="text-gold" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-900">CAD-Based Planning</h4>
                  <p className="text-xs text-gray-500 font-light">Calculated spot-lux distributions</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-gold/15 flex items-center justify-center mt-0.5 shrink-0">
                  <Check size={12} className="text-gold" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-900">Laser Calibration</h4>
                  <p className="text-xs text-gray-500 font-light">Post-install precision adjustments</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 flex items-center gap-5">
              <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center border border-gray-100">
                <Compass className="text-gold" size={22} />
              </div>
              <div>
                <p className="text-xs font-mono text-gray-400 tracking-wider uppercase">ARCHITECTURAL DESIGN INTEGRITY</p>
                <p className="text-sm text-gray-700 font-medium font-sans">Co-created with principal planners and luxury brands</p>
              </div>
            </div>
          </div>

          {/* Right Block: Image with elegant floating zoom and border decorations */}
          <div className="lg:col-span-6 relative">
            <div className="absolute top-[-15px] left-[-15px] w-20 h-20 border-t-2 border-l-2 border-gold/40 rounded-tl-3xl pointer-events-none" />
            <div className="absolute bottom-[-15px] right-[-15px] w-20 h-20 border-b-2 border-r-2 border-gold/40 rounded-br-3xl pointer-events-none" />
            
            {/* Main Image container with scale zoom on hover */}
            <div className="overflow-hidden rounded-[32px] bg-gray-100 shadow-2xl relative group cursor-pointer aspect-[4/3] max-w-full">
              <motion.img 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                src="/src/assets/images/emergex_about_lighting_1782115476798.jpg"
                alt="Sophisticated interior architectural light rays planning"
                className="w-full h-full object-cover transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              
              {/* Overlay with floating lux coordinate */}
              <div className="absolute bottom-6 left-6 glass-morphism px-4 py-2.5 rounded-2xl border border-white/30 shadow-lg flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-gold animate-ping" />
                <span className="text-[10px] font-mono text-gray-800 tracking-widest uppercase">PROVED SYSTEM REVEAL: 2700K AT WORK</span>
              </div>
            </div>
          </div>

        </div>

        {/* Premium Grid Statistics (Section 2 - stats grid) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mt-24 border-t border-gray-100 pt-16">
          {stats.map((stat, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              key={i}
              className="flex flex-col gap-2 p-5 bg-gray-50/50 rounded-2xl border border-gray-100 hover:border-gold/20 hover:bg-white transition-all duration-300"
            >
              <h4 className="text-4xl font-sans font-light text-gray-900 tracking-tight">{stat.value}</h4>
              <p className="text-xs font-semibold text-gray-800 tracking-wider uppercase font-sans mt-1">{stat.label}</p>
              <p className="text-xs text-gray-400 font-light">{stat.desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
