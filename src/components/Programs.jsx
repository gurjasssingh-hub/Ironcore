import React from 'react';

const programs = [
  {
    id: 1,
    title: 'Weight Training',
    tag: 'Hypertrophy & Strength',
    description: 'Master progressive overload through structured barbell blocks, precision tracking, and biomechanical form alignment.',
    perks: ['Custom 4-6 week blocks', 'Form video analysis', 'Strength metrics dashboard']
  },
  {
    id: 2,
    title: 'Fat Loss',
    tag: 'Metabolic Conditioning',
    description: 'Optimize your caloric deficit using target heart-rate zones, high-energy circuits, and sustainable nutritional frameworks.',
    perks: ['Body composition scans', 'Macro target planning', 'Heart-rate zone tracking']
  },
  {
    id: 3,
    title: 'CrossFit',
    tag: 'High Intensity WOD',
    description: 'Merge elite gymnastics, Olympic weightlifting, and metabolic conditioning in a competitive group programming format.',
    perks: ['Daily performance leaderboard', 'Mobility preparation sessions', 'Certified L1 coaching']
  },
  {
    id: 4,
    title: 'Personal Coaching',
    tag: '1-on-1 Elite Design',
    description: 'The ultimate bespoke experience. 100% customized routine, daily accountability, and integrated lifestyle strategy.',
    perks: ['24/7 direct communication', 'Weekly check-in analytics', 'Individualized recovery protocols']
  }
];

export default function ProgramsSection() {
  return (
    <section id="programs" className="bg-black text-white py-24 px-6 max-w-7xl mx-auto font-sans antialiased">
      
      {/* Premium Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-6 max-w-6xl mx-auto">
        <div className="space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-400 block">
            Our Disciplines
          </span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase">
            Training Programs
          </h2>
        </div>
        <p className="text-neutral-400 max-w-md text-sm leading-relaxed">
          Hyper-focused training pathways built to eliminate plateaus, maximize athletic output, and build functional longevity.
        </p>
      </div>

      {/* Grid Configuration: 1 col on mobile, 2 on tablet/desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {programs.map((program) => (
          <div 
            key={program.id}
            className="group relative flex flex-col justify-between p-8 sm:p-10 bg-neutral-950 rounded-3xl border border-neutral-900/80 hover:border-emerald-500/30 transition-all duration-500 hover:shadow-[0_15px_40px_rgba(16,185,129,0.02)]"
          >
            {/* Top Row: Title & Arrow Indicator */}
            <div>
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold tracking-widest text-emerald-400 uppercase">
                    {program.tag}
                  </span>
                  <h3 className="text-2xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-emerald-400">
                    {program.title}
                  </h3>
                </div>
                
                {/* Modern Corner Arrow Box */}
                <div className="w-10 h-10 rounded-xl border border-neutral-800 flex items-center justify-center text-neutral-400 bg-neutral-900/40 group-hover:bg-emerald-500 group-hover:border-emerald-500 group-hover:text-black transition-all duration-300 shrink-0">
                  <svg 
                    className="w-4 h-4 transform group-hover:-translate-y-[1px] group-hover:translate-x-[1px] transition-transform" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </div>

              {/* Main Description */}
              <p className="text-neutral-400 text-sm font-light leading-relaxed mb-8 max-w-xl">
                {program.description}
              </p>
            </div>

            {/* Bottom Row: Included Perks Tokens */}
            <div className="pt-6 border-t border-neutral-900/60">
              <div className="flex flex-wrap gap-2">
                {program.perks.map((perk, idx) => (
                  <span 
                    key={idx}
                    className="text-[11px] font-medium text-neutral-300 bg-neutral-900 border border-neutral-800/80 px-3 py-1.5 rounded-lg transition-colors duration-300 group-hover:border-neutral-800"
                  >
                    {perk}
                  </span>
                ))}
              </div>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}