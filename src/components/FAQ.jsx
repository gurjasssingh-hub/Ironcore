import React, { useState } from "react";

const FAQ = () => {
  const [active, setActive] = useState(null);

  const faqs = [
    {
      question: "Do you offer a free trial?",
      answer:
        "Yes. New members can experience our facilities and training environment with a complimentary trial session.",
    },
    {
      question: "Can I cancel my membership anytime?",
      answer:
        "Absolutely. Memberships can be cancelled according to the terms outlined in your selected plan.",
    },
    {
      question: "Are personal training sessions included?",
      answer:
        "Personal coaching is available through select membership packages and customized training plans.",
    },
    {
      question: "What are your operating hours?",
      answer:
        "Our facility is accessible 24/7, allowing members to train whenever it fits their schedule.",
    },
    {
      question: "Is the gym suitable for beginners?",
      answer:
        "Yes. Our trainers provide guidance and personalized programs designed for every fitness level.",
    },
    {
      question: "What should I bring for my first visit?",
      answer:
        "Bring comfortable workout clothing, a water bottle, and a positive mindset. We'll handle the rest.",
    },
  ];

  return (
    <section
      id="faq"
      className="bg-black text-white px-6 sm:px-8 md:px-12 lg:px-20 py-24 md:py-32"
    >
      <div className="max-w-4xl mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-orange-500 uppercase tracking-[0.3em] text-xs font-medium mb-4">
            FAQ
          </p>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight mb-6">
            Frequently Asked
            <br />
            Questions
          </h2>

          <p className="text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Everything you need to know before starting your
            fitness journey with us.
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-white/10 rounded-2xl overflow-hidden bg-white/[0.02]"
            >
              <button
                onClick={() =>
                  setActive(active === index ? null : index)
                }
                className="w-full flex items-center justify-between p-6 md:p-7 text-left"
              >
                <h3 className="text-base md:text-lg font-medium text-white">
                  {faq.question}
                </h3>

                <span
                  className={`text-orange-500 text-2xl transition-transform duration-300 ${
                    active === index ? "rotate-45" : ""
                  }`}
                >
                  +
                </span>
              </button>

              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  active === index
                    ? "grid-rows-[1fr]"
                    : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-6 md:px-7 pb-6 text-zinc-400 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FAQ;