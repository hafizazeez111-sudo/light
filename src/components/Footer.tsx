/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sparkles, Instagram, Linkedin, Facebook, ArrowUp, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  
  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const currentYear = 2026;

  return (
    <footer className="bg-[#0A0A0A] text-white pt-20 pb-12 border-t border-white/5 relative overflow-hidden">
      
      {/* Decorative vertical coordinate grid metric lines */}
      <div className="absolute top-0 left-[10%] w-[1px] h-full bg-white/5 pointer-events-none" />
      <div className="absolute top-0 right-[10%] w-[1px] h-full bg-white/5 pointer-events-none" />

      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Upper footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10 text-left">
          
          {/* Logo Brand information (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gold/15 flex items-center justify-center">
                <Sparkles size={14} className="text-gold" />
              </div>
              <span className="font-semibold tracking-[0.25em] text-lg text-white">EMERGEX</span>
            </div>

            <p className="font-sans text-gray-400 text-sm leading-relaxed max-w-sm font-light">
              Transforming Architecture Through Light. Designers and planners of calculated premium illumination systems for commercial, retail, residential, and restoration workspaces.
            </p>

            {/* Social media links vector icon circles */}
            <div className="flex items-center gap-3 pt-2">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:border-gold hover:text-gold flex items-center justify-center transition-colors shadow-inner"
              >
                <Instagram size={16} />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:border-gold hover:text-gold flex items-center justify-center transition-colors shadow-inner"
              >
                <Linkedin size={16} />
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:border-gold hover:text-gold flex items-center justify-center transition-colors shadow-inner"
              >
                <Facebook size={16} />
              </a>
            </div>
          </div>

          {/* Sitemaps (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-mono text-gray-500 uppercase tracking-widest">— LINKS</h4>
            <ul className="space-y-2.5 text-xs uppercase tracking-wider font-semibold">
              <li>
                <a href="#home" className="text-gray-400 hover:text-gold transition-colors block">Home</a>
              </li>
              <li>
                <a href="#about" className="text-gray-400 hover:text-gold transition-colors block">About</a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-gold transition-colors block">Services</a>
              </li>
              <li>
                <a href="#portfolio" className="text-gray-400 hover:text-gold transition-colors block">Portfolio</a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-gold transition-colors block">Contact</a>
              </li>
            </ul>
          </div>

          {/* Quick contact (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-mono text-gray-500 uppercase tracking-widest">— COMPLIANCE & SPECS</h4>
            <div className="space-y-3.5 text-xs text-gray-400 font-light">
              <div className="flex items-start gap-2.5">
                <MapPin size={14} className="text-gold shrink-0 mt-0.5" />
                <span>Corp HQ: No.15, Residency Avenue, Trivandrum & Residency Circle, Bangalore, India.</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={14} className="text-gold shrink-0" />
                <span>design@emergexlighting.com</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={14} className="text-gold shrink-0" />
                <span>+91 9497 453 210</span>
              </div>
              <div className="pt-2">
                <span className="text-[10px] font-mono tracking-widest uppercase border border-gold/30 bg-gold/5 text-gold px-2.5 py-1 rounded-full font-bold">
                  DIALUX CERTIFIED STUDIO
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Lower copyright bar */}
        <div className="pt-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-xs text-gray-500 font-sans font-light">
            © {currentYear} Emergex Architectural Lighting. All Rights Reserved. Made with architectural precision.
          </p>

          <button
            onClick={handleScrollTop}
            className="flex items-center gap-2.5 text-xs font-mono tracking-widest uppercase text-gray-400 hover:text-gold transition-colors group cursor-pointer"
          >
            <span>Back to top</span>
            <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:border-gold group-hover:text-gold transition-all">
              <ArrowUp size={14} className="transform group-hover:translate-y-[-2px] transition-transform" />
            </div>
          </button>
        </div>

      </div>
    </footer>
  );
}
