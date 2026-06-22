/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, Calendar as CalendarIcon, Clock, X, CheckSquare, Sparkles, AlertCircle } from 'lucide-react';

// Import our modular subcomponents
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import FeaturedProjects from './components/FeaturedProjects';
import ProjectDetailModal from './components/ProjectDetailModal';
import ProcessTimeline from './components/ProcessTimeline';
import WhyChooseUs from './components/WhyChooseUs';
import TestimonialsSlider from './components/TestimonialsSlider';
import SourcingCalculator from './components/SourcingCalculator';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

import { Project } from './types';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [consultationModalOpen, setConsultationModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Booking states
  const [bookingForm, setBookingForm] = useState({
    name: '',
    email: '',
    slotDate: '',
    slotTime: '10:00 AM - Morning',
    spaceType: 'Commercial Showroom',
  });
  const [isBookingSubmitting, setIsBookingSubmitting] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Manage luxury splash timeline
  useEffect(() => {
    const splashTimer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(splashTimer);
  }, []);

  // Section Tracking via Intersection Observer
  useEffect(() => {
    const sections = ['home', 'about', 'services', 'portfolio', 'process', 'why-us', 'contact'];
    
    const observerOptions = {
      root: null,
      rootMargin: '-10% 0px -60% 0px',
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach((secId) => {
      const el = document.getElementById(secId);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((secId) => {
        const el = document.getElementById(secId);
        if (el) observer.unobserve(el);
      });
    };
  }, [loading]);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingForm.name || !bookingForm.email || !bookingForm.slotDate) return;

    setIsBookingSubmitting(true);
    setTimeout(() => {
      setIsBookingSubmitting(false);
      setBookingSuccess(true);
    }, 1500);
  };

  const resetBooking = () => {
    setBookingForm({
      name: '',
      email: '',
      slotDate: '',
      slotTime: '10:00 AM - Morning',
      spaceType: 'Commercial Showroom',
    });
    setBookingSuccess(false);
    setConsultationModalOpen(false);
  };

  return (
    <div className="relative font-sans antialiased bg-[#F7F7F5] selection:bg-gold selection:text-black">
      
      {/* 1. LUXURY LOADINGPreloader SCREEN */}
      <AnimatePresence>
        {loading && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 bg-[#0A0A0A] z-[9999] flex flex-col justify-between p-12 overflow-hidden"
          >
            {/* Top coordinate header */}
            <div className="flex justify-between items-center text-white/40 text-[10px] font-mono tracking-[0.2em] uppercase">
              <span>EMERGEX STUDIO</span>
              <span>EST. 2026</span>
            </div>

            {/* Central typography animation */}
            <div className="flex flex-col items-center gap-4 text-center">
              <motion.div
                initial={{ letterSpacing: '0.1em', opacity: 0 }}
                animate={{ letterSpacing: '0.3em', opacity: 1 }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
                className="text-white text-3xl sm:text-5xl font-sans font-medium tracking-[0.3em]"
              >
                EMERGEX
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 0.5, y: 0 }}
                transition={{ delay: 0.8, duration: 1 }}
                className="text-gold text-xs font-mono uppercase tracking-[0.25em]"
              >
                Illuminating Architecture
              </motion.div>

              {/* Progress shummer line bar */}
              <div className="w-[180px] h-[1px] bg-white/10 mt-6 relative overflow-hidden">
                <motion.div
                  initial={{ left: '-100%' }}
                  animate={{ left: '100%' }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                  className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-gold to-transparent"
                />
              </div>
            </div>

            {/* Bottom credential information badge */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-white/30 text-[9px] font-mono uppercase tracking-widest text-center sm:text-left">
              <span>DIALUX CALIBRATED OPTICAL SPECTRAL ENGINE</span>
              <span>© 2026 INITIATING SYSTEMS...</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. NAVIGATION BAR */}
      {!loading && (
        <Navbar 
          onOpenConsultation={() => setConsultationModalOpen(true)}
          activeSection={activeSection}
        />
      )}

      {/* 3. HERO (Full viewport height) */}
      <Hero 
        onOpenConsultation={() => setConsultationModalOpen(true)}
        onViewPortfolio={() => {
          const portfolioSec = document.getElementById('portfolio');
          if (portfolioSec) portfolioSec.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* 4. ABOUT SECTION (Brand story & counters) */}
      <AboutSection />

      {/* 5. SERVICES GRID DISPLAY */}
      <ServicesSection />

      {/* 6. FEATURED PROJECTS PORTFOLIO */}
      <FeaturedProjects 
        onSelectProject={(proj) => setSelectedProject(proj)}
      />

      {/* 7. DETAILED PORTFOLIO SPECIFICATIONS DRAWER */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectDetailModal 
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>

      {/* 8. PROCESS TIMELINE */}
      <ProcessTimeline />

      {/* 9. WHY CHOOSE US (Core values) */}
      <WhyChooseUs />

      {/* 10. LUMEN PLANNER WORKSPACE CALCULATOR */}
      <SourcingCalculator />

      {/* 11. CUSTOMER TESTIMONIALS SLIDER */}
      <TestimonialsSlider />

      {/* 12. DETAILED CONTACT FORM & GEOLOCATION */}
      <ContactSection />

      {/* 13. GLOBAL ROOT FOOTER */}
      <Footer />


      {/* 14. EXCLUSIVE BOOKING MODAL OVERLAY */}
      <AnimatePresence>
        {consultationModalOpen && (
          <div className="fixed inset-0 z-[100] bg-[#0A0A0A]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
               onClick={() => setConsultationModalOpen(false)}>
            
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 30 }}
              transition={{ type: 'spring', damping: 25 }}
              className="bg-white text-black rounded-[32px] w-full max-w-lg overflow-hidden shadow-2xl border border-black/15 text-left"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header coordinate bar */}
              <div className="p-6 sm:p-8 bg-gradient-to-r from-gold/15 to-[#F7F7F5] border-b border-gray-100 flex justify-between items-center relative">
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-[#D4AF37] uppercase">EXCLUSIVE RESERVATION PORTAL</span>
                  <h3 className="text-xl font-sans font-medium text-[#111111] mt-0.5">Book Design Audit</h3>
                </div>
                
                <button
                  onClick={() => setConsultationModalOpen(false)}
                  className="w-8 h-8 rounded-full border border-black/10 text-gray-400 hover:text-black flex items-center justify-center hover:bg-black/5 transition-colors cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Form Content body */}
              <div className="p-6 sm:p-8">
                <AnimatePresence mode="wait">
                  {!bookingSuccess ? (
                    <motion.form 
                      key="booking-form"
                      onSubmit={handleBookingSubmit} 
                      className="space-y-4"
                    >
                      {/* Name input */}
                      <div className="space-y-1">
                        <label className="text-[9px] font-mono tracking-wider text-gray-500 uppercase">Consultant Name *</label>
                        <input
                          type="text"
                          required
                          value={bookingForm.name}
                          onChange={(e) => setBookingForm(prev => ({ ...prev, name: e.target.value }))}
                          placeholder="Your Name"
                          className="w-full bg-[#F7F7F5] border border-black/10 rounded-xl px-4 py-3 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:border-gold"
                        />
                      </div>

                      {/* Email input */}
                      <div className="space-y-1">
                        <label className="text-[9px] font-mono tracking-wider text-gray-500 uppercase">Professional Email *</label>
                        <input
                          type="email"
                          required
                          value={bookingForm.email}
                          onChange={(e) => setBookingForm(prev => ({ ...prev, email: e.target.value }))}
                          placeholder="architect@domain.com"
                          className="w-full bg-[#F7F7F5] border border-black/10 rounded-xl px-4 py-3 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:border-gold"
                        />
                      </div>

                      {/* Slot selection */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-[9px] font-mono tracking-wider text-gray-500 uppercase">Audit Date *</label>
                          <input
                            type="date"
                            required
                            min="2026-06-22"
                            value={bookingForm.slotDate}
                            onChange={(e) => setBookingForm(prev => ({ ...prev, slotDate: e.target.value }))}
                            className="w-full bg-[#F7F7F5] border border-black/10 rounded-xl px-4 py-3 text-xs text-gray-800 focus:outline-none focus:border-gold"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[9px] font-mono tracking-wider text-gray-500 uppercase">Time Slot Interval</label>
                          <select
                            value={bookingForm.slotTime}
                            onChange={(e) => setBookingForm(prev => ({ ...prev, slotTime: e.target.value }))}
                            className="w-full h-11 bg-[#F7F7F5] border border-black/10 rounded-xl px-4 text-xs text-gray-800 focus:outline-none focus:border-gold"
                          >
                            <option value="10:00 AM - Morning">10:00 AM - Morning</option>
                            <option value="02:00 PM - Afternoon">02:00 PM - Afternoon</option>
                            <option value="05:30 PM - Civil Twilight Audit">05:30 PM - Dusk Audit</option>
                            <option value="08:00 PM - High Contrast Night Audit">08:00 PM - Night Audit</option>
                          </select>
                        </div>
                      </div>

                      {/* Space type */}
                      <div className="space-y-1">
                        <label className="text-[9px] font-mono tracking-wider text-gray-500 uppercase">Target Facility Dimension</label>
                        <select
                          value={bookingForm.spaceType}
                          onChange={(e) => setBookingForm(prev => ({ ...prev, spaceType: e.target.value }))}
                          className="w-full h-11 bg-[#F7F7F5] border border-black/10 rounded-xl px-4 text-xs text-gray-800 focus:outline-none focus:border-gold"
                        >
                          <option value="Commercial Showroom">Lux Brand Showroom / Boutique</option>
                          <option value="Grand Lobby / Atrium">Grand Hospitality Lobby</option>
                          <option value="Bespoke Private Residence">Bespoke Private Villa / Landscape</option>
                          <option value="Historical Heritage Upgrade">Heritage Retrofit & Care</option>
                        </select>
                      </div>

                      {/* Security declaration info */}
                      <div className="bg-[#F7F7F5] rounded-xl p-3 border border-black/5 flex items-center gap-2 text-[10px] text-gray-500 font-sans leading-snug">
                        <CheckSquare className="text-gold shrink-0" size={14} />
                        <span>Dusk and Night intervals feature laser optical coordinate alignment testing.</span>
                      </div>

                      {/* Submit */}
                      <button
                        type="submit"
                        disabled={isBookingSubmitting}
                        className="w-full flex items-center justify-center gap-2 bg-[#111111] hover:bg-gold hover:text-black text-white font-sans font-medium text-xs tracking-wider uppercase rounded-full py-4 transition-all"
                      >
                        {isBookingSubmitting ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            <span>PROCESSING PORTAL COMPLIANCE...</span>
                          </>
                        ) : (
                          <>
                            <span>Reserve Design Consultation Slot</span>
                          </>
                        )}
                      </button>
                    </motion.form>
                  ) : (
                    /* Success state detailed checklist ticket */
                    <motion.div
                      key="booking-success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="space-y-6 text-center py-4"
                    >
                      <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 border border-emerald-200 flex items-center justify-center mx-auto shadow-sm">
                        <Sparkles size={28} className="animate-pulse" />
                      </div>

                      <div className="space-y-1.5">
                        <h4 className="text-xs font-mono text-emerald-700 uppercase tracking-widest font-bold">RESERVATION SECURED FOR {bookingForm.slotDate}</h4>
                        <h3 className="text-xl font-sans font-medium text-[#111111]">Design Calendar Updated</h3>
                        <p className="text-xs text-gray-500 font-sans font-light max-w-sm mx-auto">
                          A calendar invite with video link and coordinate sheets was dispatched to: <strong className="text-gray-800 break-all">{bookingForm.email}</strong>.
                        </p>
                      </div>

                      {/* Informational booking checklist layout */}
                      <div className="bg-[#F7F7F5] rounded-2xl p-5 border border-black/5 text-left text-xs font-sans space-y-2.5 max-w-sm mx-auto">
                        <div className="flex justify-between">
                          <span className="text-gray-400 font-mono text-[9px]">CONGENIAL HOST:</span>
                          <span className="font-semibold text-gray-800">Emergex Principal Architect</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400 font-mono text-[9px]">SPECTRUM AUDIT:</span>
                          <span className="font-semibold text-gray-800">{bookingForm.spaceType}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400 font-mono text-[9px]">INTERVAL:</span>
                          <span className="font-semibold text-emerald-700">{bookingForm.slotTime}</span>
                        </div>
                      </div>

                      <button
                        onClick={resetBooking}
                        className="bg-[#111111] hover:bg-gold hover:text-black text-white text-xs font-sans font-medium uppercase tracking-wider rounded-full px-6 py-3 transition-colors cursor-pointer"
                      >
                        Form Completed ✔ Close Portal
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
