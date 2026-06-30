import { useState } from "react";

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const YouTubeIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
    <polygon fill="black" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
  </svg>
);

const XIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0 mt-0.5">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0 mt-0.5">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.38 2 2 0 0 1 3.59 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.53a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16a2 2 0 0 1 .27.92z" />
  </svg>
);

const PinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0 mt-0.5">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const socials = [
  { icon: <InstagramIcon />, label: "Instagram", href: "#" },
  { icon: <FacebookIcon />, label: "Facebook", href: "#" },
  { icon: <YouTubeIcon />, label: "YouTube", href: "#" },
  { icon: <XIcon />, label: "X (Twitter)", href: "#" },
];

const quickLinks = ["Home", "Programs", "Trainers", "Testimonials", "FAQ", "Contact"];
const programs = ["Weight Training", "Fat Loss", "CrossFit", "Personal Coaching"];

const contactItems = [
  { icon: <MailIcon />, text: "hello@ironcorefitness.com", href: "mailto:hello@ironcorefitness.com" },
  { icon: <PhoneIcon />, text: "+1 (555) 987-2345", href: "tel:+15559872345" },
  { icon: <PinIcon />, text: "New York, NY", href: null },
];

function NavLink({ children, href = "#" }) {
  return (
    <li>
      <a
        href={href}
        className="text-zinc-400 text-sm tracking-wide transition-colors duration-200 hover:text-orange-500"
      >
        {children}
      </a>
    </li>
  );
}

function SocialButton({ icon, label, href }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="w-10 h-10 flex items-center justify-center rounded-full border border-zinc-800 text-zinc-400 transition-all duration-200 hover:border-orange-500 hover:text-orange-500"
    >
      {icon}
    </a>
  );
}

function FooterColumnTitle({ children }) {
  return (
    <h3 className="text-white text-xs font-semibold tracking-[0.18em] uppercase mb-6">
      {children}
    </h3>
  );
}

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#000000" }} className="w-full text-white">
      {/* Main content */}
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 pt-16 pb-12">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8 xl:gap-12">

          {/* Column 1 — Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            {/* Logo */}
            <div className="mb-5 flex items-center gap-2.5">
              <div className="w-8 h-8 bg-orange-500 rounded-sm flex items-center justify-center shrink-0">
                <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                  <path d="M6.5 5.5v13M17.5 5.5v13M2 9h4.5M17.5 9H22M2 15h4.5M17.5 15H22" stroke="white" strokeWidth="2.2" strokeLinecap="round" fill="none" />
                </svg>
              </div>
              <span className="text-white text-xl font-bold tracking-tight">
                Iron<span className="text-orange-500">Core</span>
              </span>
            </div>

            <p className="text-zinc-400 text-sm leading-relaxed max-w-xs mb-8">
              Transform your body. Build strength. Train with world-class coaches and state-of-the-art facilities.
            </p>

            {/* Socials */}
            <div className="flex items-center gap-3">
              {socials.map((s) => (
                <SocialButton key={s.label} {...s} />
              ))}
            </div>
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <FooterColumnTitle>Quick Links</FooterColumnTitle>
            <ul className="space-y-3.5">
              {quickLinks.map((link) => (
                <NavLink key={link}>{link}</NavLink>
              ))}
            </ul>
          </div>

          {/* Column 3 — Programs */}
          <div>
            <FooterColumnTitle>Programs</FooterColumnTitle>
            <ul className="space-y-3.5">
              {programs.map((p) => (
                <NavLink key={p}>{p}</NavLink>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact */}
          <div>
            <FooterColumnTitle>Contact</FooterColumnTitle>
            <ul className="space-y-4">
              {contactItems.map(({ icon, text, href }) => (
                <li key={text}>
                  {href ? (
                    <a
                      href={href}
                      className="flex items-start gap-3 text-zinc-400 text-sm leading-relaxed transition-colors duration-200 hover:text-orange-500 group"
                    >
                      <span className="text-zinc-500 group-hover:text-orange-500 transition-colors duration-200">{icon}</span>
                      {text}
                    </a>
                  ) : (
                    <span className="flex items-start gap-3 text-zinc-400 text-sm leading-relaxed">
                      <span className="text-zinc-500">{icon}</span>
                      {text}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-zinc-900">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-zinc-600 text-xs tracking-wide text-center sm:text-left">
            © 2026 IronCore Fitness. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-zinc-600 text-xs tracking-wide transition-colors duration-200 hover:text-orange-500">
              Privacy Policy
            </a>
            <a href="#" className="text-zinc-600 text-xs tracking-wide transition-colors duration-200 hover:text-orange-500">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
