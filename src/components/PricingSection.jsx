import React from 'react';

const plans = [
  {
    name: 'Basic',
    price: '29',
    features: [
      'Access to gym floor & cardio area',
      '1 Complimentary trainer consultation',
      'Locker room & shower access',
      'Standard app tracking features',
    ],
    isHighlighted: false,
  },
  {
    name: 'Pro',
    price: '59',
    features: [
      'All Basic features included',
      'Unlimited group fitness classes',
      '2 Custom personal training sessions/mo',
      'Access to recovery & sauna zone',
      'Advanced performance analytics',
    ],
    isHighlighted: true, // Highlights the middle plan
  },
  {
    name: 'Elite',
    price: '99',
    features: [
      'All Pro tier features included',
      '24/7 VIP gym & facility access',
      'Dedicated 1-on-1 coach & custom diets',
      'Complimentary smoothies & supplement bar',
      'Guest passes included (2 per month)',
    ],
    isHighlighted: false,
  },
];

export default function PricingSection() {
  return (
    <section id='pricing' className="bg-black text-white py-20 px-6 max-w-7xl mx-auto font-sans antialiased">
      
      {/* Header Section */}
      <div className="text-center mb-16 space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
          Membership Tiers
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
          Choose Your Plan
        </h2>
        <p className="text-neutral-400 max-w-md mx-auto text-sm">
          Flexible monthly memberships tailored to your discipline and ultimate fitness goals. No hidden fees.
        </p>
      </div>

      {/* Pricing Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 border ${
              plan.isHighlighted
                ? 'bg-neutral-900 border-emerald-500 shadow-[0_15px_40px_rgba(16,185,129,0.15)] md:-translate-y-4 z-10'
                : 'bg-neutral-900/50 border-neutral-800/80 hover:border-neutral-700'
            }`}
          >
            {/* "Most Popular" Badge for the middle highlighted plan */}
            {plan.isHighlighted && (
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-emerald-500 text-black text-xs font-extrabold px-4 py-1 rounded-full uppercase tracking-wider shadow-md">
                Most Popular
              </span>
            )}

            {/* Plan Content */}
            <div>
              <h3 className="text-xl font-bold tracking-tight text-white mb-2">
                {plan.name}
              </h3>
              
              <div className="flex items-baseline my-4">
                <span className="text-4xl font-extrabold tracking-tight text-white">
                  ${plan.price}
                </span>
                <span className="text-neutral-400 ml-1 text-sm font-medium">/mo</span>
              </div>

              <hr className="border-neutral-800 my-6" />

              {/* Features List */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start text-sm text-neutral-300">
                    {/* SVG Checkmark icon */}
                    <svg
                      className={`w-5 h-5 mr-3 shrink-0 ${
                        plan.isHighlighted ? 'text-emerald-400' : 'text-neutral-500'
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Call to Action Button */}
            <button
              className={`w-full py-3.5 px-4 rounded-xl text-sm font-bold tracking-wide transition-all duration-200 active:scale-[0.98] ${
                plan.isHighlighted
                  ? 'bg-emerald-500 text-black hover:bg-emerald-400 shadow-lg shadow-emerald-500/20'
                  : 'bg-neutral-800 text-white hover:bg-neutral-700 border border-neutral-700/50'
              }`}
            >
              Get Started
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}