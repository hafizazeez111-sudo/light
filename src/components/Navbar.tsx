/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Menu, X, Sparkles, Phone, Mail } from 'lucide-react';

interface NavbarProps {
  onOpenConsultation: () => void;
  activeSection: string;
}

export default function Navbar({ onOpenConsultation, activeSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Process', href: '#process' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(id);
    if (element) {
      const headerOffset = 90;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 w-full z-50 px-4 sm:px-6 md:px-8 pt-4 md:pt-6 pointer-events-none"
        id="emergex-navbar"
      >
        <div 
          className={`mx-auto max-w-[1440px] pointer-events-auto rounded-full transition-all duration-500 luxury-glow ${
            isScrolled 
              ? 'bg-[#111111]/90 shadow-2xl backdrop-blur-2xl border border-white/15 py-3 px-6 text-white' 
              : 'bg-white/70 backdrop-blur-xl border border-white/20 py-4 px-8 text-black'
          }`}
        >
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div 
              onClick={() => scrollToSection('#home')} 
              className="flex items-center gap-2 cursor-pointer group"
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 ${
                isScrolled ? 'bg-gold' : 'bg-[#111111]'
              }`}>
                <Sparkles size={14} className={isScrolled ? 'text-black' : 'text-gold'} />
              </div>
              <span className={`font-medium tracking-[0.25em] text-base transition-colors duration-500 ${
                isScrolled ? 'text-white' : 'text-[#111111]'
              }`}>
                EMERGEX
              </span>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.replace('#', '');
                return (
                  <button
                    key={link.name}
                    onClick={() => scrollToSection(link.href)}
                    className={`font-sans font-medium text-[13px] tracking-wider uppercase transition-all relative py-1 cursor-pointer ${
                      isActive 
                        ? (isScrolled ? 'text-gold' : 'text-gold font-semibold')
                        : (isScrolled ? 'text-gray-300 hover:text-gold' : 'text-gray-800 hover:text-gold')
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <motion.span 
                        layoutId="activeIndicator"
                        className="absolute bottom-0 left-0 w-full h-[2px] bg-gold"
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Right Badge and CTA */}
            <div className="hidden md:flex items-center gap-4">
              <span className={`text-[11px] font-mono tracking-widest uppercase px-3 py-1 rounded-full border transition-all duration-500 ${
                isScrolled 
                  ? 'border-white/10 text-gray-400 bg-white/5' 
                  : 'border-[#111111]/10 text-gray-600 bg-[#111111]/5'
              }`}>
                Architectural Lighting Experts
              </span>

              <button
                onClick={onOpenConsultation}
                className="group flex items-center gap-2 bg-gold text-black hover:bg-white hover:text-[#111111] font-sans font-medium text-xs tracking-wider uppercase rounded-full px-5 py-2.5 shadow-md transition-all duration-300 transform active:scale-95 cursor-pointer border border-transparent hover:border-[#111111]/10"
              >
                <span>Book Consultation</span>
                <ArrowUpRight 
                  size={14} 
                  className="transition-transform duration-300 group-hover:rotate-45"
                />
              </button>
            </div>

            {/* Mobile Menu Trigger */}
            <div className="flex md:hidden items-center gap-2">
              <button
                onClick={onOpenConsultation}
                className="bg-gold text-black rounded-full px-3 py-1.5 text-[11px] tracking-wider uppercase font-medium"
              >
                Consult
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`p-1.5 rounded-full border transition-colors duration-300 ${
                  isScrolled ? 'border-white/10 text-white' : 'border-[#111111]/10 text-[#111111]'
                }`}
              >
                {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-[#0A0A0A]/95 z-40 flex flex-col justify-between p-8 pt-28 backdrop-blur-2xl"
          >
            {/* Navigation links */}
            <div className="flex flex-col gap-6">
              <div className="text-[10px] font-mono tracking-widest text-gold text-right mb-2">
                — DISCOVER ARCHITECTURE
              </div>
              {navLinks.map((link, idx) => (
                <motion.button
                  initial={{ x: -25, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.05, duration: 0.5 }}
                  key={link.name}
                  onClick={() => scrollToSection(link.href)}
                  className="text-left font-sans text-3xl font-light text-white hover:text-gold tracking-tight py-1 border-b border-white/5"
                >
                  {link.name}
                </motion.button>
              ))}
            </div>

            {/* Drawer Footer with emergency credentials */}
            <div className="flex flex-col gap-6 pt-6 border-t border-white/10">
              <div className="flex flex-col gap-2">
                <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">CONNECT WITH AN EXPERT</span>
                <a href="tel:+919876543210" className="flex items-center gap-2 text-white hover:text-gold text-sm tracking-wide">
                  <Phone size={14} className="text-gold" />
                  +91 9497 453 210
                </a>
                <a href="mailto:info@emergexlighting.com" className="flex items-center gap-2 text-white hover:text-gold text-sm tracking-wide">
                  <Mail size={14} className="text-gold" />
                  design@emergexlighting.com
                </a>
              </div>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConsultation();
                }}
                className="w-full text-center bg-gold text-[#111111] font-sans font-medium text-xs tracking-wider uppercase rounded-full py-3 block"
              >
                BOOK EXCLUSIVE APPOINTMENT
              </button>
              <div className="text-[10px] font-mono text-gray-600 text-center">
                © 2026 EMERGEX ARCHITECTURAL LIGHTING
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
