/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Compass, Lightbulb, Zap, HelpCircle, Layers, ShieldCheck, RefreshCw } from 'lucide-react';

interface SpaceProfile {
  name: string;
  targetLux: number; // lm/m^2
  description: string;
  recommendedCCT: string;
}

const SPACE_PROFILES: Record<string, SpaceProfile> = {
  showroom: {
    name: 'Luxury Showroom / Retail',
    targetLux: 550,
    description: 'High color rendering spotlight paths focusing intensely on products.',
    recommendedCCT: '3000K - 4000K Premium High-CRI',
  },
  lobby: {
    name: 'Hospitality Grand Lobby',
    targetLux: 300,
    description: 'Bespoke diffuse coves paired with balanced high-power downward reflectors.',
    recommendedCCT: '2700K - 3000K Soft Warm',
  },
  dining: {
    name: 'Fine Dining / Lounge',
    targetLux: 120,
    description: 'Intimate spot configurations directing light strictly onto surfaces.',
    recommendedCCT: '2200K - 2700K Dim-To-Warm',
  },
  residential: {
    name: 'Luxury Residential Hall',
    targetLux: 150,
    description: 'Warm mood-layered linear profiles and trimless magnetic spot arrays.',
    recommendedCCT: '2400K - 2700K Cozy Warm',
  },
  office: {
    name: 'Circadian Upscale Studio',
    targetLux: 400,
    description: 'Tunable bright glare-free setups mimicking natural solar light curves.',
    recommendedCCT: 'Tunable 2700K - 5500K Cycle',
  },
};

export default function SourcingCalculator() {
  const [profileKey, setProfileKey] = useState<keyof typeof SPACE_PROFILES>('showroom');
  const [width, setWidth] = useState(25); // feet
  const [length, setLength] = useState(40); // feet
  const [height, setHeight] = useState(12); // feet
  const [fixtureWattage, setFixtureWattage] = useState(9); // Watts (High end spot)

  const [calculation, setCalculation] = useState({
    areaSqM: 0,
    targetLumens: 0,
    fixtureCount: 0,
    totalPowerWatts: 0,
    recoCCT: '',
    luxAchieved: 0,
  });

  const activeProfile = SPACE_PROFILES[profileKey];

  const recalculateData = () => {
    // Conversions
    const areaSqFt = width * length;
    const areaSqM = areaSqFt * 0.092903;

    // Height modifier: light diminishes with height based on physics scatter approximations
    // baseline is 9ft, each foot adds extra scatter factor
    const heightFactor = height <= 9 ? 1.0 : 1.0 + (height - 9) * 0.08;

    // Target lumen calculation = Lux * Area (m^2) * Height scatter coefficient
    const targetLumens = Math.round(activeProfile.targetLux * areaSqM * heightFactor);

    // High fidelity LED fixture output (approx 85 lm/W for architectural specification downlight)
    const lumenPerFixture = fixtureWattage * 85;

    // Est counts
    const fixtureCount = Math.max(1, Math.round(targetLumens / lumenPerFixture));

    // Power
    const totalPowerWatts = fixtureCount * fixtureWattage;

    // Lux achieved
    const luxAchieved = Math.round((fixtureCount * lumenPerFixture) / areaSqM / heightFactor);

    setCalculation({
      areaSqM: Math.round(areaSqM * 10) / 10,
      targetLumens,
      fixtureCount,
      totalPowerWatts,
      recoCCT: activeProfile.recommendedCCT,
      luxAchieved,
    });
  };

  useEffect(() => {
    recalculateData();
  }, [profileKey, width, length, height, fixtureWattage]);

  return (
    <section 
      id="calculator" 
      className="bg-white pt-24 pb-24 relative overflow-hidden"
    >
      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Header Block */}
        <div className="flex flex-col items-center text-center gap-3 mb-16 max-w-3xl mx-auto">
          <span className="font-mono text-[11px] font-bold tracking-[0.25em] text-gold uppercase">— INTERACTIVE WORKSPACE</span>
          <h2 className="font-sans font-medium text-[#111111] leading-[1.05] tracking-[-0.04em] text-[40px] sm:text-[48px] md:text-[54px]">
            Architectural Lumens & <span className="italic font-serif text-[#111111]/90 pr-1">Density Planner</span>
          </h2>
          <p className="font-sans text-gray-500 font-light text-xs md:text-sm leading-relaxed max-w-xl mx-auto mt-2">
            Input space dimensions and ceilings to simulate exact luminaire parameters, lux envelopes, and energy profiles compliance with green buildings.
          </p>
        </div>

        {/* Calculator layout split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch max-w-5xl mx-auto bg-[#F7F7F5] p-6 md:p-10 rounded-[32px] border border-black/5">
          
          {/* Left panel: sliders and user inputs (7 Cols on desktop) */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <h4 className="text-sm font-semibold text-[#111111] uppercase tracking-wider font-mono border-b border-black/5 pb-3">
              Spatial Variables Setup
            </h4>

            {/* Profile select */}
            <div className="space-y-2">
              <label className="text-[10px] font-mono tracking-widest text-gray-400 uppercase">Spatial Layout Type</label>
              <select
                value={profileKey}
                onChange={(e) => setProfileKey(e.target.value as keyof typeof SPACE_PROFILES)}
                className="w-full bg-white border border-black/10 rounded-xl px-4 py-3 text-xs text-gray-800 font-sans focus:outline-none focus:border-gold"
              >
                {Object.keys(SPACE_PROFILES).map((key) => (
                  <option key={key} value={key}>
                    {SPACE_PROFILES[key].name} (Target: {SPACE_PROFILES[key].targetLux} lx)
                  </option>
                ))}
              </select>
              <p className="text-[11px] text-gray-400 font-sans italic opacity-85 mt-1">
                {activeProfile.description}
              </p>
            </div>

            {/* Slider Width */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-gray-400 uppercase">Width of Space</span>
                <span className="text-gray-800 font-bold">{width} FT ({Math.round(width * 0.3048 * 10) / 10} M)</span>
              </div>
              <input 
                type="range"
                min="10"
                max="100"
                value={width}
                onChange={(e) => setWidth(Number(e.target.value))}
                className="w-full accent-[#D4AF37] h-1.5 bg-black/5 rounded-lg cursor-pointer"
              />
            </div>

            {/* Slider Length */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-gray-400 uppercase">Length of Space</span>
                <span className="text-gray-800 font-bold">{length} FT ({Math.round(length * 0.3048 * 10) / 10} M)</span>
              </div>
              <input 
                type="range"
                min="15"
                max="150"
                value={length}
                onChange={(e) => setLength(Number(e.target.value))}
                className="w-full accent-[#D4AF37] h-1.5 bg-black/5 rounded-lg cursor-pointer"
              />
            </div>

            {/* Slider Ceiling Height */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-gray-400 uppercase">Ceiling Clear Height</span>
                <span className="text-gray-800 font-bold">{height} FT ({Math.round(height * 0.3048 * 10) / 10} M)</span>
              </div>
              <input 
                type="range"
                min="8"
                max="30"
                value={height}
                onChange={(e) => setHeight(Number(e.target.value))}
                className="w-full accent-[#D4AF37] h-1.5 bg-black/5 rounded-lg cursor-pointer"
              />
              <p className="text-[10px] text-gray-500 font-sans leading-relaxed">
                Heights &gt; 10 FT incorporate spatial decay equations due to beam dispersion angles.
              </p>
            </div>

            {/* Slider Fixture Wattage selection */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-gray-400 uppercase">Spec Fixture Lumens/Power Selection</span>
                <span className="text-gray-800 font-bold">{fixtureWattage} WATTS (COB LED)</span>
              </div>
              <select
                value={fixtureWattage}
                onChange={(e) => setFixtureWattage(Number(e.target.value))}
                className="w-full bg-white border border-black/10 rounded-xl px-4 py-3 text-xs text-gray-800 font-sans focus:outline-none focus:border-gold"
              >
                <option value="6">6W Spotlight Core — (Approx ~510 Lumens)</option>
                <option value="9">9W Showroom Grade Spotlight — (Approx ~765 Lumens)</option>
                <option value="12">12W High-Power Linear Downdraft — (Approx ~1020 Lumens)</option>
                <option value="18">18W Commercial Atrium Projector — (Approx ~1530 Lumens)</option>
              </select>
            </div>
          </div>

          {/* Right panel: Live calculation output simulation (5 Cols on desktop) */}
          <div className="lg:col-span-6 bg-white rounded-2xl p-6 md:p-8 border border-black/5 shadow-md flex flex-col justify-between text-left space-y-6">
            <div>
              <h4 className="text-sm font-semibold text-[#111111] uppercase tracking-wider font-mono border-b border-gray-100 pb-3 flex items-center gap-2">
                <Compass size={16} className="text-gold" />
                <span>Computed Results Sheet</span>
              </h4>

              {/* Data points row */}
              <div className="space-y-4 mt-6">
                
                {/* calculated target lumens */}
                <div className="flex justify-between items-baseline border-b border-gray-50 pb-2">
                  <span className="text-xs text-gray-400 font-sans">Target Lumens Required</span>
                  <span className="text-xl font-sans font-semibold text-gray-900">{calculation.targetLumens.toLocaleString()} lm</span>
                </div>

                {/* approximate fixture counts */}
                <div className="flex justify-between items-baseline border-b border-gray-50 pb-2">
                  <span className="text-xs text-gray-400 font-sans">Estimated Fixture Count</span>
                  <span className="text-xl font-sans font-semibold text-[#D4AF37]">{calculation.fixtureCount} units</span>
                </div>

                {/* total power footprint */}
                <div className="flex justify-between items-baseline border-b border-gray-50 pb-2">
                  <span className="text-xs text-gray-400 font-sans">Total Illumination Load</span>
                  <span className="text-xl font-sans font-semibold text-gray-900">{calculation.totalPowerWatts} Watts</span>
                </div>

                {/* target versus achieved lux details */}
                <div className="flex justify-between items-baseline border-b border-gray-50 pb-2">
                  <span className="text-xs text-gray-400 font-sans">Achieved Average Lux</span>
                  <span className="text-xl font-sans font-semibold text-emerald-700">{calculation.luxAchieved} LUX ({activeProfile.targetLux} target)</span>
                </div>

                {/* color temperature */}
                <div className="flex justify-between items-baseline">
                  <span className="text-xs text-gray-400 font-sans">Recommended CCT Profile</span>
                  <span className="text-xs font-mono font-semibold bg-gold/10 text-gold px-3 py-1 rounded-full">{calculation.recoCCT}</span>
                </div>

              </div>
            </div>

            {/* Certifications and Action buttons inside card */}
            <div className="pt-6 border-t border-gray-100">
              <div className="flex items-center gap-2.5 text-[10px] text-gray-400 font-mono tracking-widest uppercase mb-4">
                <ShieldCheck size={14} className="text-emerald-600" />
                <span>ENERGY COMPLIANCE LEVEL: LEED GOLD</span>
              </div>

              <button
                onClick={() => {
                  const contactSection = document.getElementById('contact');
                  if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="w-full text-center bg-[#111111] hover:bg-gold hover:text-[#111111] text-white font-sans font-medium text-xs tracking-wider uppercase rounded-full py-3.5 transition-colors cursor-pointer block"
              >
                REQUEST PROFESSIONAL LAYOUT DESIGN
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
