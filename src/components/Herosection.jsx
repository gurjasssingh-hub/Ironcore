import React from "react";

const Herosection = () => {
  return (
    <section id="Herosection"
      className="
        relative
        min-h-screen
        flex
        items-center
        bg-cover
        bg-center
        bg-no-repeat
      "
      style={{
        backgroundImage: "url('/hero.jpg')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/65" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
        <div className="max-w-3xl">

          {/* Badge */}
          <div
            className="
              inline-flex
              items-center
              rounded-full
              border border-white/20
              bg-white/10
              backdrop-blur-md
              px-4 py-2
              text-xs sm:text-sm
              text-zinc-200
            "
          >
            🔥 Trusted by 10,000+ Fitness Enthusiasts
          </div>

          {/* Heading */}
          <h1
            className="
              mt-6
              text-4xl
              sm:text-5xl
              md:text-6xl
              lg:text-7xl
              font-bold
              leading-tight
              text-white
            "
          >
            Build Strength.
            <br />
            Unlock Your Potential.
          </h1>

          {/* Description */}
          <p
            className="
              mt-6
              max-w-xl
              text-base
              sm:text-lg
              text-zinc-300
              leading-relaxed
            "
          >
            Transform your body with expert coaching,
            personalized workouts, and a community built
            for real results.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4">

            <button
              className="
                px-6 py-3
                rounded-full
                bg-white
                text-black
                font-semibold
                transition-all
                duration-300
                hover:scale-105
              "
            >
              Free Trial
            </button>

            <button
              className="
                px-6 py-3
                rounded-full
                border border-white/20
                bg-white/5
                backdrop-blur-sm
                text-white
                font-semibold
                transition-all
                duration-300
                hover:bg-white/10
              "
            >
              Learn More
            </button>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Herosection;
