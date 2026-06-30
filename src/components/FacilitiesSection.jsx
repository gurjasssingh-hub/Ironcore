import React from 'react';

const facilities = [
  {
    id: 1,
    title: 'Modern Equipment',
    description: 'Biometrically integrated strength machines, custom steel platforms, and precision cardio consoles.',
    image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=800&h=600&q=80',
    tag: 'Strength'
  },
  {
    id: 2,
    title: 'Infrared Sauna',
    description: 'Deep-tissue detoxification and rapid metabolic reset chambers calibrated for post-workout optimization.',
    image: 'sauna.jpg',
    tag: 'Detox'
  },
  {
    id: 3,
    title: 'Executive Lockers',
    description: 'Secure digital access suites complete with rainfall showers, premium grooming products, and towel service.',
    image: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=800&h=600&q=80',
    tag: 'Comfort'
  },
  {
    id: 4,
    title: 'Recovery Zone',
    description: 'Hyperbaric therapy, percussion systems, and cryo-compression sleeves to accelerate cellular repair.',
    image: 'massage.jpg',
    tag: 'Therapy'
  }
];

export default function FacilitiesSection() {
  return (
    <section className="bg-black text-white py-24 px-6 max-w-7xl mx-auto font-sans antialiased">
      
      {/* Top Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div className="space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-400 block">
            The Compound
          </span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase">
            World-Class Facilities
          </h2>
        </div>
        <p className="text-neutral-400 max-w-md text-sm leading-relaxed">
          Architectural spaces engineered strictly for physical development, structural recovery, and sensory isolation.
        </p>
      </div>

      {/* Grid Configuration: 1 Column on Mobile, 2 Columns on Tablet and Desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {facilities.map((facility) => (
          <div 
            key={facility.id}
            className="group relative h-[380px] sm:h-[450px] w-full rounded-3xl overflow-hidden border border-neutral-900 bg-neutral-950 transition-all duration-500"
          >
            {/* Absolute Photo Layer - Object cover prevents any pixel stretching or distortion */}
            <div className="absolute inset-0 w-full h-full">
              <img 
                src={facility.image} 
                alt={facility.title}
                loading="lazy"
                className="w-full h-full object-cover object-center will-change-transform transform transition-transform duration-1000 ease-out scale-100 group-hover:scale-105 opacity-50 group-hover:opacity-60"
              />
            </div>

            {/* Premium Multi-Layer Dark Gradient Mask */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent transition-opacity duration-500 group-hover:opacity-90" />
            
            {/* Top Tag Floating Element */}
            <div className="absolute top-6 left-6 z-20">
              <span className="text-[10px] font-bold tracking-widest text-emerald-400 uppercase bg-black/70 border border-emerald-500/20 px-3 py-1.5 rounded-full backdrop-blur-md">
                {facility.tag}
              </span>
            </div>

            {/* Bottom Content Area */}
            <div className="absolute bottom-0 inset-x-0 p-8 z-20 flex flex-col justify-end transform transition-transform duration-500 space-y-3">
              
              {/* Title with inline arrow interaction */}
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold tracking-tight text-white">
                  {facility.title}
                </h3>
                <div className="w-8 h-8 rounded-full border border-neutral-700 flex items-center justify-center text-white bg-black/40 group-hover:bg-emerald-500 group-hover:border-emerald-500 group-hover:text-black transition-all duration-300">
                  <svg 
                    className="w-4 h-4 transform group-hover:translate-x-[2px] transition-transform" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </div>

              {/* Description - stays locked elegantly at the base */}
              <p className="text-neutral-400 text-sm font-light leading-relaxed max-w-sm">
                {facility.description}
              </p>
              
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}