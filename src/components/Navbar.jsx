import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import Button from "./ui/Button";
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

const Navbar = () => {
  const [open, setOpen] = useState(false);

const navItems = [
  {
    name: "Programs",
    href: "#programs",
  },
  {
    name: "Trainers",
    href: "#trainers",
  },
    {
    name: "Pricing",
    href: "#pricing",
  },
  {
    name: "Contact",
    href: "#contact",
  },
  
];
  return (
    <header className="fixed top-0 left-0 w-full z-1000">
      <nav className="relative flex items-center justify-between px-6 md:px-10 lg:px-16 py-5">

        {/* Logo */}
        <div className="text-2xl font-bold text-white tracking-tight">
          IRONCORE
        </div>

        {/* Center Navigation */}
        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-10">
  {navItems.map((item) => (
    <HashLink
      key={item.name}
      smooth
      to={`/${item.href}`}
      className="
        relative
        text-sm font-medium
        text-zinc-300
        hover:text-white
        transition-all duration-300

        after:absolute
        after:left-0
        after:-bottom-1
        after:h-[2px]
        after:w-0
        after:bg-white
        after:transition-all
        after:duration-300

        hover:after:w-full
      "
    >
      {item.name}
    </HashLink>
  ))}
</div>

        {/* Desktop CTA Buttons */}
        <div className="hidden md:flex items-center gap-3">

          <Link to="/Signup">
          <button
            className="
              px-5 py-2.5
              rounded-full
              text-sm font-medium
              text-white
              hover:bg-white/10
              transition-all duration-300
            "
          >
            Sign Up
          </button>
         </Link>

          <button
            className="
              px-5 py-2.5
              rounded-full
              bg-white
              text-black
              text-sm
              font-semibold
              transition-all duration-300
              hover:scale-105
            "
          >
            Free Trial
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`
          md:hidden
          overflow-hidden
          transition-all duration-300
          bg-black/95 backdrop-blur-xl

          ${open ? "max-h-96 py-8" : "max-h-0"}
        `}
      >
        <div className="flex flex-col items-center gap-6">

        {navItems.map((item) => (
  <HashLink
    key={item.name}
    smooth
    to={`/${item.href}`}
    onClick={() => setOpen(false)}
    className="text-zinc-300 hover:text-white transition-colors duration-300"
  >
    {item.name}
  </HashLink>
))}

          <div className="flex flex-col gap-3 w-[85%] pt-4">
          
          <Link to="/Signup" className="w-full">
  <button
    className="w-full py-3 rounded-full border border-white/20 text-white"
  >
    Sign Up
  </button>
</Link>

            <Button variant="secondary" className="w-full py-3 rounded-full border border-white/20 text-white">
              Free Trial
            </Button>
          </div>

        </div>
      </div>
    </header>
  );
};

export default Navbar;