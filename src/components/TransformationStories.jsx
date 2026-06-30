import React from 'react';

const transformations = [
  {
    id: 1,
    name: 'Sarah Jenkins',
    metricLabel: 'muscle mass gained',
    metricValue: '+14 lbs',
    timeline: '14 Weeks',
    testimonial: '“The structured coaching completely shifted my mindset around nutrition. The physical change followed naturally, but the energy gain is what kept me here.”',
    // Before: Standard natural lighting portrait | After: High-intensity athletic conditioning
    beforeImg: '/Client1.jpg', 
    afterImg: '/after1.jpg'   
  },
  {
    id: 2,
    name: 'Marcus Vance',
    metricLabel: '  Lean Mass Gained',
    metricValue: '+15 lbs',
    timeline: '35 Weeks',
    testimonial: '“I completely rebuilt my physique while balancing a 60-hour work week. The custom approach isn’t a quick fix—it is a sustainable lifestyle design.”',
    // Before: Casual portrait studio shot | After: Heavy barbell lifting environment
    beforeImg: '/Client2.jpg', 
    afterImg: '/2after.jpg'   
  },
  {
    id: 3,
    name: 'Elena Rostova',
    metricLabel: 'Body Fat Dropped',
    metricValue: '-21%',
    timeline: '28 Weeks',
    testimonial: '“The programming was hyper-precise. Every block had a definitive purpose, breaking through plateaus I had been stuck on for over two years.”',
    // Before: Moody atmospheric headshot | After: Intense fitness performance training
    beforeImg: '/Client3.jpg', 
    afterImg: '/3after.jpg'   
  }
];

export default function TransformationStories() {
  return (
    <section className="bg-black text-white py-24 px-6 max-w-7xl mx-auto font-sans antialiased">
      
      {/* Premium Header */}
      <div className="text-center mb-20 space-y-4">
        <span className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-400">
          Proven Results
        </span>
        <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase">
          Elite Transformations
        </h2>
        <div className="h-[2px] w-16 bg-gradient-to-r from-transparent via-emerald-500 to-transparent mx-auto mt-4" />
      </div>

      {/* Grid Configuration */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {transformations.map((client) => (
          <div 
            key={client.id} 
            className="group flex flex-col bg-neutral-950 rounded-3xl overflow-hidden border border-neutral-900 hover:border-neutral-800 transition-all duration-500"
          >
            
            {/* Visual Frame: Before / After Split Layout */}
            <div className="relative w-full aspect-[4/5] bg-neutral-900 overflow-hidden flex gap-[2px]">
              
              {/* Before Side */}
              <div className="relative w-1/2 h-full overflow-hidden">
                <img 
                  className="w-full h-full object-cover object-center grayscale opacity-60 group-hover:opacity-40 transition-opacity duration-500" 
                  src={client.beforeImg} 
                  alt={`${client.name} Before`}
                  loading="lazy" 
                />
                <span className="absolute bottom-3 left-4 text-[10px] font-bold tracking-widest text-neutral-400 uppercase bg-black/60 px-2 py-1 rounded backdrop-blur-sm">
                  Before
                </span>
              </div>

              {/* High-Contrast Split Line Accent */}
              <div className="w-[1px] h-full bg-gradient-to-b from-neutral-800 via-emerald-500/40 to-neutral-800 z-10" />

              {/* After Side */}
              <div className="relative w-1/2 h-full overflow-hidden">
                <img 
                  className="w-full h-full object-cover object-center transform transition-transform duration-700 ease-out group-hover:scale-105" 
                  src={client.afterImg} 
                  alt={`${client.name} After`}
                  loading="lazy" 
                />
                <span className="absolute bottom-3 right-4 text-[10px] font-bold tracking-widest text-emerald-400 uppercase bg-black/60 px-2 py-1 rounded backdrop-blur-sm border border-emerald-500/20">
                  After
                </span>
              </div>

              {/* Dynamic Floating Badge Overlay */}
              <div className="absolute top-4 right-4 bg-neutral-950/80 border border-neutral-800 px-3 py-1.5 rounded-full backdrop-blur-md shadow-lg">
                <p className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider text-center">
                  Timeline: <span className="text-white font-bold">{client.timeline}</span>
                </p>
              </div>
            </div>

            {/* Metrics & Typography Panel */}
            <div className="p-8 flex-grow flex flex-col justify-between space-y-6">
              
              {/* Client & Core Achievement */}
              <div className="flex justify-between items-baseline">
                <h3 className="text-xl font-bold tracking-tight text-white group-hover:text-emerald-400 transition-colors duration-300">
                  {client.name}
                </h3>
                <div className="text-right">
                  <p className="text-[10px] text-neutral-500 uppercase font-bold tracking-wider">
                    {client.metricLabel}
                  </p>
                  <p className="text-xl font-black text-emerald-400 tracking-tight">
                    {client.metricValue}
                  </p>
                </div>
              </div>

              <div className="w-full h-[1px] bg-neutral-900" />

              {/* Premium Editorial Testimonial Quote */}
              <p className="text-neutral-400 text-sm italic font-light leading-relaxed tracking-wide">
                {client.testimonial}
              </p>
              
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}