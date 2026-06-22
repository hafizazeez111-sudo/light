/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, Service, Testimonial, ProcessStep, WhyChooseItem } from './types';

export const SERVICES: Service[] = [
  {
    id: 'arch-design',
    title: 'Architectural Lighting Design',
    description: 'Custom lighting concepts tailored to highlight the unique architectural lines and spatial flow.',
    longDescription: 'Collaborating closely with architects, we translate structure and architectural expression into beautiful, controlled illuminations. Through deep understanding of material reflectances, color rendering, and shadow play, we establish visual hierarchies that breathe life into premium structures.',
    iconName: 'Sparkles',
    keyPoints: [
      'Bespoke luxury accentuation matching architectural vocabulary',
      'Advanced luminous intensity and lux calculation profiles',
      'Integrated shadow and light balance for dramatic visual weight',
      'Precision dark-sky compliance and light spill control'
    ],
    technicalAspects: [
      'Visual light simulation (DIALux EVO & Relux)',
      'Custom fixture detailing and architectural detailing integration',
      'Unified Color Rendering Index (CRI > 95) configurations'
    ]
  },
  {
    id: 'placement-planning',
    title: 'Lighting Placement Planning',
    description: 'Precise CAD-based placement, layout designs, and installation coordination plans.',
    longDescription: 'A perfect concept can fail without absolute installation precision. We create meticulous blueprint specifications charting beam angles, exact coordinate offsets, spatial height elevations, and aiming vector vectors to guide electrical integration perfectly.',
    iconName: 'Compass',
    keyPoints: [
      'Centimeter-accurate CAD blueprints with elevation coordinates',
      'Optimum spacing configurations to eliminate glare & shadow pockets',
      'Integration drawings outlining driver junctions, thermal heat sinks, and wiring',
      'Specific aiming and focusing coordination for adjustable fixtures'
    ],
    technicalAspects: [
      'AutoCAD/Revit-integrated lighting lay-outs',
      'Beam angle overlaps & dispersion calculations',
      'Thermal mitigation & driver housing blueprints'
    ]
  },
  {
    id: 'commercial',
    title: 'Commercial Lighting Solutions',
    description: 'Retail showrooms, boutique stores, hospitality, upscale offices, and fine dining.',
    longDescription: 'High-end retail and commercial spaces demand lighting that captivates and drives conversion. We design lighting schemes that highlight luxury merchandise, improve workplace comfort through bio-centric circadian integration, and define hospitality moods.',
    iconName: 'Boxes',
    keyPoints: [
      'Intelligent high-CRI retail spotlighting representing exact fabric colors',
      'Dynamic tunable-white circadian cycle environments for smart offices',
      'Hospitality architectural moods matching custom dimming schedules',
      'High energy efficiency compliance with LEED guidelines'
    ],
    technicalAspects: [
      'CRI & R9 rendering customization for upscale garments/products',
      'DALI and KNX protocol integrations',
      'Glare-reduction engineering (UGR < 16)'
    ]
  },
  {
    id: 'residential',
    title: 'Residential Lighting Design',
    description: 'Bespoke custom lighting schemes for luxury villas, modern apartments, and premium estates.',
    longDescription: 'A home is a sanctuary that changes moods throughout the day. We layer general ambient, warm task, and luxury accent lights in high-end residential projects to evoke serene and intimate responses, making interiors look airy and visually rich.',
    iconName: 'Home',
    keyPoints: [
      'Super-dim-to-warm linear lighting for cosy, restorative spaces',
      'Minimalist plaster-in trimless fixtures that merge into architecture',
      'Outdoor facade and botanical uplighting that defines luxury evening curb appeal',
      'Sleek keypad integrations for custom scene recall with a single click'
    ],
    technicalAspects: [
      '0.1% flicker-free dimming drivers (Phase, 0-10V, DALI)',
      'Plaster-in profile specifications for seamless ceiling transitions',
      'Waterproof architectural rated rating (IP67/IP68) for landscape highlights'
    ]
  },
  {
    id: 'renovation',
    title: 'Renovation Lighting Transformations',
    description: 'Retrofitting and upgrading legacy systems with modern, highly efficient architectural lighting.',
    longDescription: 'Transform existing traditional spaces into modern visual masterpieces without altering physical partitions. We carefully study historic or aged structures to replace inefficient hot fixtures with advanced micro-LED architectural setups.',
    iconName: 'RefreshCw',
    keyPoints: [
      'Non-invasive fixture micro-integrations protecting heritage structures',
      'Dramatic improvement in energy use and thermal load profiles',
      'Integration of modern trimless profiles into pre-existing plaster frames',
      'Enhanced lighting quality, rendering, and smart protocol support'
    ],
    technicalAspects: [
      'Advanced driver power factor optimization (>0.95)',
      'Custom bezel designs to fit pre-existing structural ceiling cutouts',
      'Strategic wireless mesh smart control transitions (Casambi/RF)'
    ]
  },
  {
    id: 'consultation',
    title: 'Consultation & Execution Support',
    description: 'Expert project support, professional fixture selection guidance, and on-site alignment.',
    longDescription: 'We stay on your design journey from the first conceptual drawing to the final evening of alignment. Our design partners get complete, objective product sourcing lists, independent of single-brand constraints, followed by strict site inspection audits.',
    iconName: 'FileText',
    keyPoints: [
      'Strict independent professional product evaluation lists',
      'Accurate mock-ups and on-site light tests before full purchase',
      'Comprehensive final fixture aiming, beam lens modification, and centering',
      'Client staff and homeowner instruction for automated scene configurations'
    ],
    technicalAspects: [
      'Luminous flux and beam angle auditing',
      'Spectral distribution matching across different manufacturers',
      'Accurate lux measurement verification at point-of-use plane'
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'skin-story',
    name: 'Skin Story',
    tagline: 'Precision Dermatology Clinic with Healing Luminous Experience',
    category: 'Commercial',
    location: 'Bangalore',
    year: '2025',
    imageUrl: '/src/assets/images/emergex_project_comm_1782115491171.jpg',
    description: 'A luxurious wellness and dermatology clinic featuring high-CRI lighting to represent skin tones in their truest and healthiest state, under serene, calming temperatures.',
    challenge: 'A medical clinic requires high functional lux levels, but a premium skin boutique must remain calming, warm, and inviting. The design had to eliminate harsh shadows on patient faces while supporting meticulous clinical checkups.',
    solution: 'Designed and implemented custom-fabricated warm-white stretch luminous ceilings that act as continuous sky panels, delivering shadow-free diffused lighting (CRI > 98) paired with trimless adjustable directional task spotlights.',
    lightingSpecs: {
      fixtures: ['Plaster-in Trimless Recessed Downlights', 'Tunable Luminous Tension Ceilings', 'Under-cabinet Soft Contour LED Strips'],
      colorTemperature: 'Tunable 2700K - 4000K',
      controlSystem: 'Casambi Wireless Smart Mesh Control',
      energySaved: '32% compared to traditional clinic baseline'
    }
  },
  {
    id: 'grammam',
    name: 'Grammam Restaurant',
    tagline: 'Modern Traditional Fine Dining Embraced in Warm Golden Rays',
    category: 'Commercial',
    location: 'Trivandrum',
    year: '2024',
    imageUrl: '/src/assets/images/emergex_project_hotel_1782115533227.jpg',
    description: 'An elegant traditional dining space upgraded with specialized warm architectural accents to accentuate luxury materials and organic local clay-plaster wall textures.',
    challenge: 'Preserving the historic warm feel of a heritage culinary concept while incorporating modern, low-glare commercial performance fixtures hidden silently within traditional timber ceiling rafters.',
    solution: 'Placed ultra-narrow beam spotlight fixtures pointing directly onto tables, keeping pathways beautifully dark and intimate. Used continuous warm 2200K graze lighting across clay plaster walls to elevate organic textures.',
    lightingSpecs: {
      fixtures: ['Micro-pinhole Accent Projectors (UGR < 10)', '2200K Flexible Wall-grazing Profiles', 'Low-voltage Custom Pendant Modules'],
      colorTemperature: '2200K - 2700K Dim-To-Warm',
      controlSystem: 'DALI-2 Multi-scene System with Smart Astro Clock Scheduler',
      energySaved: '40% through scheduled occupancy scene dimming'
    }
  },
  {
    id: 'obo',
    name: 'OBO Lounge & Bar',
    tagline: 'Premium Hospitality Experience Fueled by Vibrant and Luxurious Shadows',
    category: 'Commercial',
    location: 'Trivandrum',
    year: '2025',
    imageUrl: '/src/assets/images/emergex_about_lighting_1782115476798.jpg',
    description: 'An upscale nighttime socializing hub that uses highly integrated linear lighting solutions to create rich visual flow, luxury architectural depths, and clean geometric forms.',
    challenge: 'Creating a highly dramatic nightlife environment where light sources are fully invisible, yet the bar counter and visual alcoves remain striking focus points without causing pixelated dark zones.',
    solution: 'Integrated custom dual-extrusion diffuse lighting profiles into the bar fascia, columns, and back-shelving. Leveraged high-contrast uplights at the base of structural partitions to shape luxury room definitions.',
    lightingSpecs: {
      fixtures: ['Invisible Recessed Plaster-In LED Channels', 'High-Output Waterproof Counter Uplights', 'Snoot-shielded Accent Spotlights'],
      colorTemperature: '2400K Ultra-Warm Monochrome',
      controlSystem: 'Unified KNX Controller with Automated Sound-Responsive Scene Dimming',
      energySaved: '28% over previous neon-based installation'
    }
  },
  {
    id: 'diamond-boutique',
    name: 'Diamond Boutique',
    tagline: 'Spectacular Shimmer and High-Contrast Gemstone Brilliance',
    category: 'Commercial',
    location: 'Chennai',
    year: '2024',
    imageUrl: '/src/assets/images/emergex_project_comm_1782115491171.jpg',
    description: 'A distinguished, high-security luxury jewelry showroom designed with micro-angled visual beams to activate intense structural reflection in premium gemstones.',
    challenge: 'Diamonds require a high intensity of narrow, cool-colored light beams to generate maximum spectral fire, but the gold display cases require warm, rich illumination. Standard light fixtures merge these zones into a flat, unengaging haze.',
    solution: 'Engineered a highly precise dual-source lighting structure. High-intensity cool white 5500K narrow micro-beam spotlights target individual diamonds, while deep-warm 2700K CRI 98 linear strips bathe luxury velvet and gold counters behind glass.',
    lightingSpecs: {
      fixtures: ['5500K Narrow-beam (8-degree) Micro-spotlights', '2700K High-Density Under-shelf LED Strips', 'Sleek Linear Low-glare Downlights'],
      colorTemperature: 'Dual-Zone (2700K Warm & 5500K Cool)',
      controlSystem: 'Centralized Digital Dimming Panel integrating Security & Lux Balancing',
      energySaved: '45% through high-efficiency narrow-optical LEDs'
    }
  },
  {
    id: 'hotel-residency',
    name: 'Hotel Residency Tower Lobby',
    tagline: 'Grand Architectural High-Ceiling Illumination and Welcoming Luxury',
    category: 'Hospitality',
    location: 'Trivandrum',
    year: '2025',
    imageUrl: '/src/assets/images/emergex_project_hotel_1782115533227.jpg',
    description: 'The monumental lobby of an iconic luxury business hotel, redefined with premium scale-balanced high-ceiling lighting and organic sculptural light cascades.',
    challenge: 'Illuminating a triple-height vault ceiling (9 meters high) uniformly without producing high-glare shafts or making maintenance access impossible, while generating an instant sensation of absolute luxury.',
    solution: 'Mounted high-intensity architectural narrow reflectors on upper ledges for indirect ceiling bounces. Paired this with custom dual-optic trimless downlights with magnetic snap-out trim plates for secure ground-level maintenance.',
    lightingSpecs: {
      fixtures: ['High-Power Narrow Beam Stadium-grade Recessed Coves', 'Sculptural Custom Acrylic Light Columns', 'Magnetic Recessed Trimless Spotlines'],
      colorTemperature: '3000K Warm Premium White',
      controlSystem: 'Digital DMX 512 + KNX Automation for 5-stage Day/Night Mood Cycle',
      energySaved: '35% reduction in total baseline hospitality power load'
    }
  },
  {
    id: 'santhosh-residence',
    name: 'Santhosh Luxury Residence',
    tagline: 'Private Luxury Tropical Villa Framed in Warm Geometric Contours',
    category: 'Residential',
    location: 'Trivandrum',
    year: '2024',
    imageUrl: '/src/assets/images/emergex_project_res_1782115506410.jpg',
    description: 'An expansive private estate blending tropical raw architecture with minimal, luxury lighting integrations that shape the villa’s indoor-outdoor night facade.',
    challenge: 'Lighting a home surrounding large glass curtain structures without creating confusing reflections on windows at night, whilst ensuring the private gardens look naturally integrated into the luxury architecture.',
    solution: 'Implemented precise dark-sky external garden spot-lighting on palms and textured brick borders while keeping internal glass boundaries softly uplit. Used floor-recessed micro up-lights to graze columns without light entering the home.',
    lightingSpecs: {
      fixtures: ['IP67 Waterproof Trimless Inground Uplights', 'Ultra-Warm 2400K Plaster-in Contour Coves', 'Adjustable Micro Snout Downlights'],
      colorTemperature: '2400K Inside - 2700K Outside',
      controlSystem: 'Home Automation Interface (Lutron HomeWorks) with iOS Integration',
      energySaved: '50% using customized low-wattage exterior accentuation schedules'
    }
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Consultation & Concept Formulation',
    description: 'The journey starts with a highly collaborative discovery workshop. We study your structural designs, understand your design vocabulary, materials, and compile goals.',
    deliverables: [
      'Visual light concept draft and mood board references',
      'Initial spatial light zone definitions',
      'Budget and timeline feasibility plans'
    ]
  },
  {
    number: '02',
    title: 'Architectural Site & Plan Analysis',
    description: 'We run deep analysis of technical blue-prints, material specifications, and environmental conditions. If build construction is underway, we analyze physical site conditions.',
    deliverables: [
      'Daylight bounce reflection patterns analysis',
      'Structural ceiling/wall void verification blueprints',
      'Ambient background light interference reports'
    ]
  },
  {
    number: '03',
    title: 'Precision CAD-Based Planning',
    description: 'We build an absolute coordinate map of premium light placement. Using advanced spatial simulations, we confirm there will be no glare or flat, uninspired zones.',
    deliverables: [
      'Comprehensive 2D blueprint AutoCAD files and electrical coordinate maps',
      '3D DIALux lighting calculations proving precise spot lux levels',
      'Detailed fixture schedule outlining beam spreads, wattages & driver setups'
    ]
  },
  {
    number: '04',
    title: 'Bespoke Lighting Placement Mapping',
    description: 'We pinpoint specialized lighting track arrays, warm coves, and premium spotlight angles onto physical layout maps, managing power supply architectures carefully.',
    deliverables: [
      'Aiming vector schedules and beam dispersion overlays',
      'Driver junction box layouts and smart controller cabling paths',
      'Custom wall panel and smart keypad mapping specifications'
    ]
  },
  {
    number: '05',
    title: 'Strategic Fixture Execution & Delivery',
    description: 'We manufacture or hand-curate premium architectural fixtures from world-class laboratories. We work hand-in-hand with site engineers to secure flawless plaster-in integrations.',
    deliverables: [
      'Strict quality checks testing spectral consistency (MacAdam steps < 2)',
      'On-site design orientation audits for electrical technicians',
      'Early test fixture fittings preventing depth/thermal errors'
    ]
  },
  {
    number: '06',
    title: 'Final Commissioning & Laser Tuning',
    description: 'Once all spatial fixtures are live, our design team arrives after dark for absolute calibration. Every adjustable spotlight is hand-aligned using state-of-the-art laser pointers.',
    deliverables: [
      'Custom luxury scenes programmed on control panels (Day, Dawn, Gala, Rest)',
      'Comprehensive maintenance guidebook and exact fixture replacement manifest',
      'The illuminated architectural spatial experience goes live'
    ]
  }
];

export const WHY_CHOOSE_US: WhyChooseItem[] = [
  {
    id: 'precision',
    title: 'Precision CAD-Based Planning',
    description: 'We do not rely on guesses. Every downlight and linear channel is calculated on DIALux and placed with millimeter accuracy inside detailed engineering blueprints.',
    iconName: 'Compass'
  },
  {
    id: 'premium',
    title: 'Premium Lighting Solutions',
    description: 'We source next-generation light engines with high color fidelity (CRI > 95, R9 > 85), flicker-free drivers, and beautiful warm dim profiles reminiscent of natural candlelight.',
    iconName: 'Sparkles'
  },
  {
    id: 'expertise',
    title: 'Expert Project Leadership',
    description: 'With over 100+ prestigious commercial and premium residential spatial concepts delivered, we coordinate perfectly with engineers, builders, and bespoke joiners.',
    iconName: 'GraduationCap'
  },
  {
    id: 'control-integration',
    title: 'Smart Automation Protocols',
    description: 'Flawless integrations with DALI, KNX, Casambi, and Lutron systems. We organize complex cabling systems into simple, beautiful physical keypads and iPad dashboards.',
    iconName: 'Cpu'
  },
  {
    id: 'custom-detailing',
    title: 'Bespoke Product Engineering',
    description: 'When catalog fixtures cannot achieve your spatial vision, we design, engineer, and fabricate customized linear extrusions and modular plaster-in frames.',
    iconName: 'Sliders'
  },
  {
    id: 'lifelong',
    title: 'End-to-End Care Package',
    description: 'We oversee the design from conceptual napkin sketches to physical night audits with laser aligners, concluding with custom scene configurations.',
    iconName: 'Award'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote: "Emergex has elevated our architectural vision to a whole new dimension. Their CAD planning eliminated any flat-zone ambiguity, and the final laser adjustment was incredibly precise.",
    author: "Ar. Rahul Krishna",
    role: "Lead Principal Architect at Studio K",
    projectAssociated: "Skin Story Clinic & Boutique",
    rating: 5
  },
  {
    id: '2',
    quote: "Our tropical villa transforms into an absolute visual sanctuary as dusk falls. By hiding the light fixtures and highlighting the clay facades, Emergex created a masterpiece.",
    author: "Santhosh Chandran",
    role: "Luxury Homeowner & Philanthropist",
    projectAssociated: "Private Villa (Trivandrum)",
    rating: 5
  },
  {
    id: '3',
    quote: "Lighting cool diamonds while maintaining warm, welcoming customer booths is a tough challenge. Emergex achieved it beautifully. Our sales velocity and customer praise are proof of their work.",
    author: "Meera Alagappan",
    role: "Managing Director of Diamond Boutique",
    projectAssociated: "Chennai Showroom Layout",
    rating: 5
  },
  {
    id: '4',
    quote: "The team’s mastery of the DALI control system and their dedication during nighttime fine-aiming audits was exceptional. A truly high-end architectural lighting service.",
    author: "Siddharth Nair",
    role: "Director of Projects, Residency Group of Hotels",
    projectAssociated: "Residency Tower Grand Lobby",
    rating: 5
  }
];
