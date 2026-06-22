/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, MessageSquare, Send, CheckCircle, Clock, Sparkles } from 'lucide-react';
import { ContactFormState } from '../types';

export default function ContactSection() {
  const [form, setForm] = useState<ContactFormState>({
    name: '',
    email: '',
    phone: '',
    projectType: 'Commercial Showroom',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [ticketNumber, setTicketNumber] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone) return;

    setIsSubmitting(true);

    // Simulate luxury processing
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setTicketNumber(`EMX-2026-${Math.floor(1000 + Math.random() * 9000)}`);
    }, 1800);
  };

  const handleReset = () => {
    setForm({
      name: '',
      email: '',
      phone: '',
      projectType: 'Commercial Showroom',
      message: '',
    });
    setSubmitSuccess(false);
  };

  return (
    <section 
      id="contact" 
      className="bg-[#111111] text-white pt-32 pb-24 relative overflow-hidden"
    >
      {/* Decorative luxury light accents and grids */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full bg-gold/5 blur-[150px] pointer-events-none" />
      <div className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full bg-slate-400/5 blur-[150px] pointer-events-none" />

      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-start gap-3 mb-16 md:mb-20">
          <div className="flex items-center gap-3">
            <span className="font-mono font-medium text-xs tracking-widest text-[#D4AF37] border-b border-[#D4AF37]">05</span>
            <span className="font-sans text-[11px] font-mono tracking-widest uppercase text-gray-400">Contact Us</span>
          </div>
          
          <h2 className="font-sans font-medium text-white leading-[1.05] tracking-[-0.04em] text-[40px] sm:text-[54px] md:text-[64px]">
            Let's Illuminate Your<br />
            <span className="italic font-serif text-white/90 pr-1">Next Project.</span>
          </h2>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Direct Credentials & Luxury Google Map (7 Cols on desktop) */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <h3 className="text-xl font-sans font-medium text-white tracking-wide">
              Emergex HQ Office
            </h3>

            <p className="text-gray-400 text-sm leading-relaxed font-sans font-light">
              Connect with our illumination consultants for customized lux maps, DIALux models, and premium specified fixtures.
            </p>

            {/* Quick action grid cards */}
            <div className="space-y-4">
              <a 
                href="https://wa.me/919497453210" 
                target="_blank" 
                rel="noreferrer"
                className="group flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl p-4 hover:border-emerald-500/50 hover:bg-white/10 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                  <MessageSquare size={18} />
                </div>
                <div>
                  <p className="text-[9px] font-mono text-gray-500 tracking-wider">WHATSAPP CHAT</p>
                  <p className="text-sm font-semibold text-white group-hover:text-emerald-400 transition-colors">+91 9497 453 210</p>
                </div>
              </a>

              <a 
                href="mailto:design@emergexlighting.com" 
                className="group flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl p-4 hover:border-gold/50 hover:bg-white/10 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-[9px] font-mono text-gray-500 tracking-wider">EMAIL COMMUNICATION</p>
                  <p className="text-sm font-semibold text-white group-hover:text-gold transition-colors">design@emergexlighting.com</p>
                </div>
              </a>

              <a 
                href="tel:+919497453210" 
                className="group flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl p-4 hover:border-gold/50 hover:bg-white/10 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-[9px] font-mono text-gray-500 tracking-wider">OFFICE DIRECT LINE</p>
                  <p className="text-sm font-semibold text-white group-hover:text-gold transition-colors">+91 9497 453 210</p>
                </div>
              </a>

              <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl p-4">
                <div className="w-10 h-10 rounded-xl bg-zinc-800 flex items-center justify-center text-gray-400">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-[9px] font-mono text-gray-500 tracking-wider">OFFICE LOCATIONS</p>
                  <p className="text-sm font-semibold text-white">Bangalore & Trivandrum, India</p>
                </div>
              </div>
            </div>

            {/* Luxurious Integrated Styled Google Map container */}
            <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative bg-zinc-950 aspect-video w-full mt-6">
              <iframe 
                title="Emergex Architectural Lighting Headquarters Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3945.922158866!2d76.9531818!3d8.5241386!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05b1c9bb!2sTrivandrum%2C%20Kerala!5e0!3m2!1sen!2sin!4v1711124430154!5m2!1sen!2sin"
                className="w-full h-full border-0 grayscale invert contrast-125 brightness-90 animate-pulse-slow"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-3 left-3 bg-black/75 backdrop-blur-md text-[9px] font-mono tracking-widest uppercase border border-white/10 px-2.5 py-1 text-gold rounded-full">
                ACTIVE RADAR GEO-COORDS
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Luxury Glass Form / Real-time Ticket (7 Cols on desktop) */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {!submitSuccess ? (
                /* Contact Inputs Panel */
                <motion.div
                  key="contact-form"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.5 }}
                  className="bg-white/5 backdrop-blur-md rounded-[32px] p-8 md:p-10 border border-white/10 shadow-2xl text-left"
                >
                  <h3 className="text-xl font-sans font-medium text-white mb-6 flex items-center gap-3">
                    <Sparkles size={18} className="text-gold" />
                    <span>Inquiry Specification Sheet</span>
                  </h3>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Name input */}
                      <div className="flex flex-col gap-2">
                        <label className="text-[10px] font-mono tracking-widest text-gray-400 uppercase">Full Name *</label>
                        <input 
                          type="text"
                          required
                          name="name"
                          value={form.name}
                          onChange={handleInputChange}
                          placeholder="Lord Foster"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-gold focus:bg-white/10 transition-all font-sans"
                        />
                      </div>

                      {/* Email input */}
                      <div className="flex flex-col gap-2">
                        <label className="text-[10px] font-mono tracking-widest text-gray-400 uppercase">Professional Email *</label>
                        <input 
                          type="email"
                          required
                          name="email"
                          value={form.email}
                          onChange={handleInputChange}
                          placeholder="design@fosterpartners.com"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-gold focus:bg-white/10 transition-all font-sans"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Phone input */}
                      <div className="flex flex-col gap-2">
                        <label className="text-[10px] font-mono tracking-widest text-gray-400 uppercase">Contact Number *</label>
                        <input 
                          type="tel"
                          required
                          name="phone"
                          value={form.phone}
                          onChange={handleInputChange}
                          placeholder="+91 9497 453 210"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-gold focus:bg-white/10 transition-all font-sans"
                        />
                      </div>

                      {/* Project Type Selector */}
                      <div className="flex flex-col gap-2">
                        <label className="text-[10px] font-mono tracking-widest text-gray-400 uppercase">Spatial Category</label>
                        <select 
                          name="projectType"
                          value={form.projectType}
                          onChange={handleInputChange}
                          className="w-full bg-white/10 border border-white/10 rounded-xl px-4 py-3.5 text-xs text-white focus:outline-none focus:border-gold focus:bg-zinc-900 transition-all font-sans"
                        >
                          <option value="Commercial Showroom" className="bg-zinc-900 text-white">Commercial Showroom</option>
                          <option value="Hospitality / Grand Lobby" className="bg-zinc-900 text-white">Hospitality / Grand Lobby</option>
                          <option value="Fine Dining / Lounge" className="bg-zinc-900 text-white">Fine Dining / Lounge</option>
                          <option value="Private Luxury Villa" className="bg-zinc-900 text-white">Private Luxury Villa</option>
                          <option value="Historical Renovation" className="bg-zinc-900 text-white">Historical Renovation</option>
                          <option value="General Architecture Consultation" className="bg-zinc-900 text-white">General Architecture Consultation</option>
                        </select>
                      </div>
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-mono tracking-widest text-gray-400 uppercase">Project details / Scope requirements</label>
                      <textarea 
                        name="message"
                        value={form.message}
                        onChange={handleInputChange}
                        rows={4}
                        placeholder="Write details of spatial sizes, ceiling heights, specific dimming requirements or timeline parameters..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-gold focus:bg-white/10 transition-all font-sans resize-none"
                      />
                    </div>

                    {/* Form submission button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-3 bg-gold text-[#111111] hover:bg-white hover:text-black font-sans font-medium text-xs tracking-wider uppercase rounded-full py-4 transition-all duration-300 disabled:opacity-50 cursor-pointer shadow-lg active:scale-95"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-[#111111] border-t-transparent rounded-full animate-spin" />
                          <span>TRANSMITTING TO DESIGN ENG...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Inquiry</span>
                          <Send size={14} />
                        </>
                      )}
                    </button>
                  </form>
                </motion.div>
              ) : (
                /* Spectacular submission receipt sheet details */
                <motion.div
                  key="success-receipt"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, type: 'spring' }}
                  className="bg-white text-black rounded-[32px] p-8 md:p-10 border border-gold/30 shadow-2xl relative text-left"
                >
                  {/* Watermark of Emergex */}
                  <div className="absolute top-10 right-10 text-[9px] font-mono tracking-wider bg-gold/15 text-gold px-3.5 py-1.5 rounded-full border border-gold/25 font-bold">
                    OFFICIAL SPECIFICATION TICKET
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-500">
                        <CheckCircle size={24} />
                      </div>
                      <div>
                        <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">TRANSMISSION SECURED</p>
                        <h3 className="text-2xl font-sans font-medium tracking-tight text-[#111111]">
                          Thank you, {form.name}
                        </h3>
                      </div>
                    </div>

                    <p className="text-xs text-gray-600 font-sans font-light leading-relaxed">
                      Your spatial lighting profile was compiled and written to the database. An Emergex principal illumination planner will audit the details within 4 business hours.
                    </p>

                    {/* Technical receipt coordinates printout */}
                    <div className="bg-[#F7F7F5] border border-black/5 rounded-2xl p-6 space-y-4">
                      
                      <div className="flex justify-between items-center border-b border-gray-200 pb-3">
                        <span className="text-[10px] font-mono text-gray-400">TICKET NUMBER</span>
                        <span className="text-xs font-mono font-bold text-gray-800">{ticketNumber}</span>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-xs font-sans">
                        <div>
                          <p className="text-[9px] font-mono text-gray-400">REGISTERED EMAIL</p>
                          <p className="font-semibold text-gray-800 mt-0.5 break-all">{form.email}</p>
                        </div>
                        <div>
                          <p className="text-[9px] font-mono text-gray-400">PHONE COORDINATES</p>
                          <p className="font-semibold text-gray-800 mt-0.5">{form.phone}</p>
                        </div>
                        <div>
                          <p className="text-[9px] font-mono text-gray-400">SPATIAL SELECTION</p>
                          <p className="font-semibold text-gray-800 mt-0.5">{form.projectType}</p>
                        </div>
                        <div>
                          <p className="text-[9px] font-mono text-gray-400">AUDIT INTERVAL</p>
                          <p className="font-semibold text-emerald-700 mt-0.5 flex items-center gap-1">
                            <Clock size={12} />
                            <span>&lt; 4 Hours</span>
                          </p>
                        </div>
                      </div>

                      {form.message && (
                        <div className="pt-3 border-t border-gray-200">
                          <p className="text-[9px] font-mono text-gray-400 uppercase">TRANSMITTED MESSAGE PACK:</p>
                          <p className="text-xs text-gray-500 italic mt-1 font-light leading-relaxed">
                            "{form.message}"
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Action button row to submit another */}
                    <div className="flex flex-wrap gap-4 items-center justify-between pt-2">
                      <button
                        onClick={() => window.open(`https://wa.me/919497453210?text=Hello+Emergex%21+I+just+submitted+ticket+${ticketNumber}+regarding+my+${encodeURIComponent(form.projectType)}+and+wanted+to+share+site+blueprints.`, '_blank')}
                        className="bg-emerald-500 text-white font-sans text-[11px] font-semibold uppercase tracking-wider rounded-full px-6 py-3.5 hover:bg-emerald-600 transition-all cursor-pointer flex items-center gap-2"
                      >
                        <MessageSquare size={14} />
                        <span>Share Blueprints on WhatsApp</span>
                      </button>

                      <button
                        onClick={handleReset}
                        className="text-xs text-gray-500 hover:text-black border-b border-gray-400 hover:border-black transition-all cursor-pointer font-sans"
                      >
                        Submit Another Sheet
                      </button>
                    </div>

                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
