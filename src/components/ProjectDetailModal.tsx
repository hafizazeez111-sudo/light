/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { X, Calendar, MapPin, Layers, Lightbulb, Compass, BarChart, ShieldCheck } from 'lucide-react';
import { Project } from '../types';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  if (!project) return null;

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-[#0A0A0A]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 md:p-10"
      onClick={onClose}
    >
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 40 }}
        transition={{ type: 'spring', damping: 26, stiffness: 180 }}
        className="bg-white rounded-3xl w-full max-w-5xl overflow-hidden shadow-2xl border border-black/10 flex flex-col md:flex-row relative max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button top-right absolute */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-20 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-white flex items-center justify-center hover:bg-gold hover:text-black transition-all cursor-pointer shadow-lg"
        >
          <X size={18} />
        </button>

        {/* Left column: Epic layout cover of architectural photography */}
        <div className="md:w-1/2 relative bg-zinc-950 min-h-[300px] md:min-h-0 flex flex-col justify-end">
          <img
            src={project.imageUrl}
            alt={project.name}
            className="absolute inset-0 w-full h-full object-cover opacity-80"
            referrerPolicy="no-referrer"
          />
          {/* Subtle gradient wash */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20" />
          
          <div className="relative p-8 md:p-10 text-white z-10 space-y-3">
            <span className="text-[10px] font-mono tracking-widest text-gold uppercase px-3 py-1 rounded-full border border-gold/30 bg-gold/10 self-start inline-block">
              {project.category}
            </span>
            <h3 className="text-3xl md:text-4xl font-sans font-medium tracking-tight leading-none text-white">
              {project.name}
            </h3>
            <p className="text-gray-300 font-sans text-sm font-light italic max-w-md">
              "{project.tagline}"
            </p>
          </div>
        </div>

        {/* Right column: Technical documentation layout */}
        <div className="md:w-1/2 p-8 md:p-10 overflow-y-auto space-y-8 bg-white max-h-[50vh] md:max-h-[90vh]">
          {/* Spatial specifications metrics banner */}
          <div className="grid grid-cols-2 gap-4 border-b border-gray-100 pb-6">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gray-50 flex items-center justify-center border border-gray-100">
                <MapPin size={16} className="text-gold" />
              </div>
              <div>
                <p className="text-[10px] font-mono text-gray-400 tracking-wider">LOCATION</p>
                <p className="text-sm font-semibold text-gray-800">{project.location}, India</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gray-50 flex items-center justify-center border border-gray-100">
                <Calendar size={16} className="text-gold" />
              </div>
              <div>
                <p className="text-[10px] font-mono text-gray-400 tracking-wider">COMPLETED</p>
                <p className="text-sm font-semibold text-gray-800">Year {project.year}</p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h4 className="text-[10px] font-mono text-gray-400 tracking-widest uppercase">— SPATIAL BRIEF</h4>
            <p className="text-slate-600 font-sans text-sm leading-[1.8] font-light">
              {project.description}
            </p>
          </div>

          {/* Technical Challenge and Elegant Solution */}
          {project.challenge && (
            <div className="space-y-4 pt-4 border-t border-gray-100">
              <div className="space-y-2">
                <h4 className="text-[10px] font-mono text-amber-600 tracking-widest uppercase flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  THE ARCHITECTURAL CHALLENGE
                </h4>
                <p className="text-slate-600 font-sans text-sm leading-[1.8] font-light">
                  {project.challenge}
                </p>
              </div>

              <div className="space-y-2 pt-2">
                <h4 className="text-[10px] font-mono text-emerald-600 tracking-widest uppercase flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  OUR CUSTOM SOLUTIONS
                </h4>
                <p className="text-slate-600 font-sans text-sm leading-[1.8] font-light bg-emerald-50/40 p-4 rounded-2xl border border-emerald-100">
                  {project.solution}
                </p>
              </div>
            </div>
          )}

          {/* Technical fixtures schedule catalog & statistics */}
          {project.lightingSpecs && (
            <div className="space-y-4 pt-4 border-t border-gray-100">
              <h4 className="text-[10px] font-mono text-gray-400 tracking-widest uppercase">— TECHNICAL FIXTURES CATALOG</h4>
              
              <div className="space-y-2.5">
                {project.lightingSpecs.fixtures?.map((fix, idx) => (
                  <div key={idx} className="flex items-center gap-3 bg-[#F7F7F5] border border-black/5 rounded-xl px-4 py-3">
                    <div className="w-2 h-2 rounded-full bg-gold" />
                    <span className="text-xs font-mono text-gray-800">{fix}</span>
                  </div>
                ))}
              </div>

              {/* Specs parameters table */}
              <div className="grid grid-cols-2 gap-4 mt-4 bg-gray-50 rounded-2xl p-4 border border-gray-100">
                <div>
                  <p className="text-[9px] font-mono text-gray-400 tracking-wider">SPECTRUM VALUE</p>
                  <p className="text-xs font-semibold text-gray-800 mt-1">{project.lightingSpecs.colorTemperature}</p>
                </div>
                <div>
                  <p className="text-[9px] font-mono text-gray-400 tracking-wider">ENERGY CONSERVATION</p>
                  <p className="text-xs font-semibold text-emerald-700 mt-1">{project.lightingSpecs.energySaved}</p>
                </div>
                <div className="col-span-2 pt-4 border-t border-gray-200">
                  <p className="text-[9px] font-mono text-gray-400 tracking-wider">PROTOCOL ENGINE INTEGRATION</p>
                  <p className="text-xs font-semibold text-gray-800 mt-1">{project.lightingSpecs.controlSystem}</p>
                </div>
              </div>
            </div>
          )}

          {/* Certification seal */}
          <div className="pt-6 border-t border-gray-100 flex items-center gap-3 text-emerald-700 font-mono text-xs">
            <ShieldCheck size={18} />
            <span>COMMISSIONED • 100% DIALUX CALCULATIONS PROVED</span>
          </div>
        </div>

      </motion.div>
    </div>
  );
}
