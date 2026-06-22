/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Compass, Sparkles, Filter, ChevronRight, X, Layers, Lightbulb, Zap, HelpCircle } from 'lucide-react';
import { PROJECTS } from '../data';
import { Project } from '../types';

interface FeaturedProjectsProps {
  onSelectProject: (project: Project) => void;
}

export default function FeaturedProjects({ onSelectProject }: FeaturedProjectsProps) {
  const [filter, setFilter] = useState<'All' | 'Commercial' | 'Residential' | 'Hospitality'>('All');

  const filteredProjects = filter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  return (
    <section 
      id="portfolio" 
      className="bg-[#111111] text-white pt-32 pb-24 relative overflow-hidden"
    >
      {/* Dynamic luxury dark background highlights */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full bg-gold/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] rounded-full bg-slate-400/5 blur-[120px] pointer-events-none" />

      {/* Grid horizontal metrics lines for high-end blueprint aesthetic */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-white/5" />
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white/5" />

      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Header and Filter trigger */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 md:mb-20">
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <span className="font-mono font-medium text-xs tracking-widest text-[#D4AF37] border-b border-[#D4AF37]">03</span>
              <span className="font-sans text-[11px] font-mono tracking-widest uppercase text-gray-400">Selected Works</span>
            </div>
            
            <h2 className="font-sans font-medium text-white leading-[1.05] tracking-[-0.04em] text-[40px] sm:text-[54px] md:text-[64px]">
              Architectural <span className="italic font-serif text-white/90 pr-2 block sm:inline">Lighting</span><br />
              <span className="text-[#D4AF37] font-light">Portfolio on Display.</span>
            </h2>
          </div>

          {/* Interactive filter row with luxury design */}
          <div className="flex flex-wrap items-center gap-2 bg-white/5 p-1.5 rounded-full border border-white/10 self-start lg:self-auto">
            {(['All', 'Commercial', 'Residential', 'Hospitality'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`font-sans text-[11px] font-medium uppercase tracking-widest px-4 py-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  filter === cat 
                    ? 'bg-gold text-black shadow-lg font-semibold' 
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Project Grid: 2 Columns on desktop, 1 Column mobile */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 30 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                key={project.id}
                onClick={() => onSelectProject(project)}
                className="group cursor-pointer rounded-[24px] overflow-hidden bg-zinc-900 border border-white/5 shadow-2xl relative aspect-[4/3] flex flex-col justify-end"
              >
                {/* Background image & zoom hover */}
                <div className="absolute inset-0 z-0 overflow-hidden">
                  <img
                    src={project.imageUrl}
                    alt={project.name}
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105 brightness-[0.8]"
                    referrerPolicy="no-referrer"
                  />
                  {/* Luxury dynamic dark gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-85 group-hover:from-black group-hover:via-black/50 transition-all duration-500" />
                </div>

                {/* Top Corner Badge (Coordinates & Location) */}
                <div className="absolute top-6 left-6 flex items-center gap-2 bg-black/60 backdrop-blur-md border border-white/10 px-3.5 py-1.5 rounded-full z-10">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
                  <span className="text-[9px] font-mono tracking-widest text-gray-300 uppercase">
                    {project.location} • {project.year}
                  </span>
                </div>

                {/* Bottom Left / Bottom Right elements */}
                <div className="relative p-8 z-10 w-full flex items-end justify-between gap-4">
                  <div className="space-y-1.5 text-left">
                    <span className="text-[10px] font-mono tracking-widest uppercase text-gold font-medium">
                      {project.category} SPECIFICATION
                    </span>
                    <h3 className="text-2xl font-sans font-medium tracking-tight text-white group-hover:text-gold transition-colors duration-300">
                      {project.name}
                    </h3>
                    <p className="text-[12px] text-gray-400 font-light opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-1 group-hover:translate-y-0 h-4 line-clamp-1 max-w-[280px]">
                      {project.tagline}
                    </p>
                  </div>

                  {/* Elegant arrow circular card button */}
                  <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center transition-all duration-300 group-hover:bg-gold group-hover:text-black group-hover:rotate-45">
                    <ArrowUpRight size={18} className="text-white group-hover:text-black" />
                  </div>
                </div>

                {/* Shimmer line indicator */}
                <div className="absolute bottom-0 left-0 w-0 h-[3px] bg-gold group-hover:w-full transition-all duration-500" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Portfolio Stats Highlight row for credibility */}
        <div className="mt-20 border-t border-white/5 pt-12 flex flex-col md:flex-row items-center justify-between gap-8 text-[#F7F7F5]">
          <div className="flex gap-12 flex-wrap justify-start">
            <div className="space-y-1">
              <p className="text-[10px] font-mono text-gray-500 tracking-wider">CRI FIDELITY BASELINE</p>
              <p className="text-lg font-medium">CRI &gt; 95 (R9 &gt; 80)</p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-mono text-gray-500 tracking-wider">OPTICAL UGR SCORE</p>
              <p className="text-lg font-medium">UGR &lt; 16 (Low-glare glare guard)</p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-mono text-gray-500 tracking-wider">CONTROL INTEGRATIONS</p>
              <p className="text-lg font-medium">DALI-2 + Casambi + KNX compatible</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Compass size={22} className="text-gold" />
            <span className="text-[11px] font-mono text-gray-400 tracking-widest uppercase">ALL SPECTRAL SYSTEMS CERTIFIED FOR 2026</span>
          </div>
        </div>

      </div>
    </section>
  );
}
