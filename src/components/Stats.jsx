import React from "react";

const Stats = () => {
  const stats = [
    { value: "5K+", label: "Active Members" },
    { value: "50+", label: "Elite Trainers" },
    { value: "15+", label: "Years Experience" },
    { value: "24/7", label: "Gym Access" },
  ];

  return (
    <section className="bg-black py-24 md:py-32 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-14 lg:gap-y-0">

          {stats.map((stat, index) => (
            <div
              key={index}
              className="relative text-center group"
            >
              {/* Divider */}
              {index !== stats.length - 1 && (
                <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 h-16 w-px bg-white/10" />
              )}

              <h3
                className="
                  text-5xl
                  md:text-6xl
                  lg:text-7xl
                  font-light
                  tracking-tight
                  text-white
                  transition-all
                  duration-300
                  group-hover:text-orange-400
                "
              >
                {stat.value}
              </h3>

              <p
                className="
                  mt-4
                  text-[11px]
                  uppercase
                  tracking-[0.35em]
                  text-zinc-500
                "
              >
                {stat.label}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Stats;