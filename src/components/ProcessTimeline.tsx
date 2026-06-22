/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROCESS_STEPS } from '../data';
import { ChevronLeft, ChevronRight, CheckCircle2, ChevronDown } from 'lucide-react';

export default function ProcessTimeline() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section 
      id="process" 
      className="bg-white pt-32 pb-24 relative overflow-hidden"
    >
      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col items-start gap-3 mb-16 md:mb-20">
          <div className="flex items-center gap-3">
            <span className="font-mono font-medium text-xs tracking-widest text-[#D4AF37] border-b border-[#D4AF37]">04</span>
            <span className="font-sans text-[11px] font-mono tracking-widest uppercase text-gray-500">Our Process</span>
          </div>
          
          <h2 className="font-sans font-medium text-[#111111] leading-[1.05] tracking-[-0.04em] text-[40px] sm:text-[54px] md:text-[64px]">
            From Concept <span className="italic font-serif text-[#111111]/90 pr-2 pb-1">To Illumination.</span><br />
            <span className="text-[#D4AF37] font-light">Millimeter accuracy.</span>
          </h2>
        </div>

        {/* --- DESKTOP VIEW: HORIZONTAL TIMELINE --- */}
        <div className="hidden lg:block space-y-16">
          {/* Timeline numbers ribbon */}
          <div className="relative">
            {/* Background connecting rail line */}
            <div className="absolute top-1/2 left-0 w-full h-[2px] bg-gray-100 transform -translate-y-1/2 z-0" />
            
            {/* Actively filled progress line */}
            <div 
              className="absolute top-1/2 left-0 h-[2px] bg-gold transform -translate-y-1/2 z-0 transition-all duration-700" 
              style={{ width: `${(activeStep / (PROCESS_STEPS.length - 1)) * 100}%` }}
            />

            {/* Individual step trigger markers */}
            <div className="relative z-10 flex justify-between items-center">
              {PROCESS_STEPS.map((step, idx) => {
                const isActive = activeStep === idx;
                const isPassed = idx < activeStep;
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveStep(idx)}
                    className="flex flex-col items-center group cursor-pointer focus:outline-none"
                  >
                    {/* Pulsing indicator bubble */}
                    <div 
                      className={`w-12 h-12 rounded-full border-2 flex items-center justify-center font-mono text-sm transition-all duration-500 bg-white ${
                        isActive 
                          ? 'border-gold text-gold scale-110 shadow-lg font-bold' 
                          : isPassed 
                            ? 'border-gold bg-gold text-black font-semibold' 
                            : 'border-gray-200 text-gray-400 group-hover:border-gold/50 group-hover:text-[#111111]'
                      }`}
                    >
                      {step.number}
                    </div>

                    {/* Step Title Label */}
                    <span 
                      className={`text-xs font-semibold uppercase tracking-wider mt-4 transition-all duration-300 ${
                        isActive ? 'text-[#111111] font-bold' : 'text-gray-400 group-hover:text-gray-700'
                      }`}
                    >
                      {step.title.split(' & ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active step contents showcase */}
          <div className="bg-[#F7F7F5] rounded-[32px] p-10 border border-black/5 grid grid-cols-12 gap-12 items-center min-h-[300px]">
            <div className="col-span-7 space-y-4 text-left">
              <span className="text-[11px] font-mono tracking-widest text-gold uppercase font-bold">
                PHASE {PROCESS_STEPS[activeStep].number} — ACTION ITEMS
              </span>
              
              <h3 className="text-3xl font-sans font-medium text-[#111111] tracking-tight">
                {PROCESS_STEPS[activeStep].title}
              </h3>
              
              <p className="text-gray-600 font-sans text-sm leading-relaxed font-light">
                {PROCESS_STEPS[activeStep].description}
              </p>

              {/* Navigation controls underneath */}
              <div className="flex gap-3 pt-4">
                <button
                  disabled={activeStep === 0}
                  onClick={() => setActiveStep(prev => Math.max(0, prev - 1))}
                  className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center hover:border-gold hover:text-gold transition-colors disabled:opacity-25"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  disabled={activeStep === PROCESS_STEPS.length - 1}
                  onClick={() => setActiveStep(prev => Math.min(PROCESS_STEPS.length - 1, prev + 1))}
                  className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center hover:border-gold hover:text-gold transition-colors disabled:opacity-25"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            {/* High-end list of outputs / physical deliverables */}
            <div className="col-span-5 bg-white rounded-2xl p-8 border border-black/5 space-y-5 shadow-sm text-left">
              <h4 className="text-[10px] font-mono tracking-widest text-[#111111] uppercase font-bold border-b border-gray-100 pb-3">
                CERTIFIED DELIVERABLES
              </h4>
              
              <div className="space-y-4">
                {PROCESS_STEPS[activeStep].deliverables.map((del, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <CheckCircle2 size={16} className="text-gold shrink-0 mt-0.5" />
                    <span className="text-xs text-gray-700 font-sans font-light leading-snug">{del}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>


        {/* --- MOBILE VIEW: VERTICAL STACK --- */}
        <div className="block lg:hidden space-y-6">
          {PROCESS_STEPS.map((step, idx) => (
            <div 
              key={idx}
              className="bg-[#F7F7F5] rounded-2xl p-6 border border-black/5 flex flex-col gap-4 text-left"
            >
              <div className="flex justify-between items-center border-b border-black/5 pb-3">
                <span className="w-8 h-8 rounded-full bg-gold/15 flex items-center justify-center font-mono text-xs text-gold font-bold">
                  {step.number}
                </span>
                <span className="text-[10px] font-mono tracking-wider text-gray-400">PHASE</span>
              </div>

              <h3 className="text-lg font-semibold text-[#111111]">
                {step.title}
              </h3>

              <p className="text-xs text-gray-500 font-sans font-light leading-relaxed">
                {step.description}
              </p>

              {/* Mobile Deliverables */}
              <div className="bg-white rounded-xl p-4 border border-black/5 space-y-2.5">
                <h4 className="text-[9px] font-mono tracking-widest text-[#111111] font-bold">DELIVERABLES:</h4>
                {step.deliverables.map((del, i) => (
                  <div key={i} className="flex gap-2 items-start">
                    <CheckCircle2 size={12} className="text-gold shrink-0 mt-0.5" />
                    <span className="text-[11px] text-gray-600 font-sans font-light leading-snug">{del}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
