import React from 'react';

const trainers = [
  {
    id: 1,
    name: 'Jane Doe',
    specialty: 'High-Intensity Interval Training (HIIT)',
    experience: '6+ Years',
    image: '/Trainer1.jpg'
  },
  {
    id: 2,
    name: 'John Smith',
    specialty: 'Strength & Conditioning',
    experience: '8+ Years',
    image: '/Trainer2.jpg'
  },
  {
    id: 3,
    name: 'Alex Morgan',
    specialty: 'Yoga & Mindfulness',
    experience: '5+ Years',
    image: '/Trainer3.jpg'
  }
];

export default function TrainersSection() {
  return (
    // section blends seamlessly into an app-wide black background
    <section id='trainers' className="bg-black text-white py-20 px-6 max-w-7xl mx-auto font-sans antialiased">
      
      {/* Header Section with subtle accent */}
      <div className="text-center mb-16 space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
          Expert Team
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
          Meet Our Trainers
        </h2>
        <div className="h-1 w-12 bg-emerald-400 mx-auto rounded-full mt-2" />
      </div>
      
      {/* Grid: Uses a max-w constraint to prevent massive cards on ultra-wide screens */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {trainers.map((trainer) => (
          <div 
            key={trainer.id} 
            className="group relative bg-neutral-900 rounded-3xl overflow-hidden border border-neutral-800/60 hover:border-emerald-500/30 transition-all duration-500 hover:shadow-[0_10px_30px_rgba(16,185,129,0.05)]"
          >
            {/* Anti-Tearing Photo Container */}
            <div className="w-full aspect-[4/5] bg-neutral-800 overflow-hidden relative">
              <img 
                className="trainer-photo w-full h-full object-cover object-top will-change-transform transform transition-transform duration-700 ease-out group-hover:scale-105"
                src={trainer.image} 
                alt={`Trainer ${trainer.name}`}
                loading="lazy"
              />
              {/* Subtle dark overlay gradient from the bottom to make text transition smoother */}
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/40 via-transparent to-transparent" />
            </div>
            
            {/* Trainer Details */}
            <div className="p-6 relative">
              <h3 className="trainer-name text-xl font-bold text-white tracking-tight transition-colors duration-300 group-hover:text-emerald-400">
                {trainer.name}
              </h3>
              
              <hr className="border-neutral-800 my-3" />
              
              <div className="space-y-2">
                <p className="trainer-specialty text-sm text-neutral-400 flex justify-between items-center">
                  <span className="text-xs text-neutral-500 uppercase tracking-wider">Specialty</span>
                  <span className="text-right font-medium max-w-[70%] truncate">{trainer.specialty}</span>
                </p>
                <p className="trainer-experience text-sm text-neutral-400 flex justify-between items-center">
                  <span className="text-xs text-neutral-500 uppercase tracking-wider">Experience</span>
                  <span className="font-medium text-emerald-400">{trainer.experience}</span>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}