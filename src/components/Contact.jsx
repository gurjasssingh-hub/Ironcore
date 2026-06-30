import React from "react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="bg-black text-white px-6 md:px-12 lg:px-20 py-24 md:py-32"
    >
      <div className="max-w-7xl mx-auto">

        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left Side */}
          <div>
            <p className="text-orange-500 uppercase tracking-[0.3em] text-xs mb-4">
              Contact
            </p>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight mb-6">
              Get In Touch
            </h2>

            <p className="text-zinc-400 text-lg leading-relaxed mb-12">
              Ready to start your transformation? Reach out to our team
              and we'll help you find the perfect training program.
            </p>

            <div className="space-y-8">

              <div>
                <p className="text-zinc-500 uppercase tracking-[0.2em] text-xs mb-2">
                  Email
                </p>
                <p className="text-white text-lg">
                  hello@ironcorefitness.com
                </p>
              </div>

              <div>
                <p className="text-zinc-500 uppercase tracking-[0.2em] text-xs mb-2">
                  Phone
                </p>
                <p className="text-white text-lg">
                  +1 (555) 987-2345
                </p>
              </div>

              <div>
                <p className="text-zinc-500 uppercase tracking-[0.2em] text-xs mb-2">
                  Location
                </p>
                <p className="text-white text-lg">
                  125 Fitness Avenue, New York, NY
                </p>
              </div>

            </div>
          </div>

          {/* Right Side Form */}
          <div className="border border-white/10 rounded-3xl p-8 md:p-10">

            <form className="space-y-6">

              <div>
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-orange-500 transition"
                />
              </div>

              <div>
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-orange-500 transition"
                />
              </div>

              <div>
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-orange-500 transition"
                />
              </div>

              <div>
                <textarea
                  rows="5"
                  placeholder="Tell us about your fitness goals..."
                  className="w-full bg-transparent border-b border-white/10 py-4 outline-none resize-none focus:border-orange-500 transition"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 transition py-4 rounded-2xl font-medium"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;