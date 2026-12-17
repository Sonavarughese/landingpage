"use client";

import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    "Services",
    "Yoga",
    "Contact",
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-green-100">

      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

        {/* LOGO */}

        <a href="#home" className="text-3xl font-bold text-green-800 tracking-tight">
          mindora<span className="text-purple-500">.</span>
        </a>

        {/* DESKTOP NAVIGATION */}

        <div className="hidden md:flex items-center gap-9">

          {links.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-gray-600 font-medium hover:text-green-700 transition-all duration-300 hover:-translate-y-1"
            >
              {item}
            </a>
          ))}

        </div>

        {/* GET STARTED BUTTON */}

        <a
          href="/about"
          className="hidden md:inline-block bg-green-800 text-white px-7 py-3 rounded-full font-semibold shadow-lg hover:bg-green-700 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
        >
          Get Started →
        </a>

        {/* MOBILE MENU BUTTON */}

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-3xl text-green-800"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          ☰
        </button>

      </div>

      {/* MOBILE NAVIGATION */}

      {menuOpen && (
        <div className="md:hidden flex flex-col gap-5 px-8 pb-7 bg-white border-t border-green-100">

          {links.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="text-gray-700 font-medium hover:text-green-700 transition"
            >
              {item}
            </a>
          ))}

          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="bg-green-800 text-white px-6 py-3 rounded-full text-center"
          >
            Get Started →
          </a>

        </div>
      )}

    </nav>
  );
}