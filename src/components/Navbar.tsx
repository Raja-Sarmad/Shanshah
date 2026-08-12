"use client";

import React from "react";
import DoodleFace from "./DoodleFace";

interface NavbarProps {
  textColorClass?: string;
}

export default function Navbar({ textColorClass = "text-black" }: NavbarProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 sm:px-12 py-6 transition-colors duration-500 pointer-events-auto">
      <nav className="max-w-7xl mx-auto flex items-center justify-between font-bold text-lg tracking-tight">
        {/* Left: works */}
        <a
          href="#works"
          className={`hover:opacity-70 transition-opacity ${textColorClass} text-xl sm:text-2xl font-extrabold uppercase tracking-tight`}
        >
          works
        </a>

        {/* Center: shanshah with doodle icon */}
        <a
          href="#home"
          className={`hover:opacity-70 transition-opacity ${textColorClass} text-xl sm:text-2xl font-extrabold tracking-normal flex items-center gap-2`}
        >
          <DoodleFace className="w-6 h-6 sm:w-7 sm:h-7 inline-block transform -rotate-12" />
          <span>Mr. Shanshah</span>
        </a>

        {/* Right: contact */}
        <a
          href="#contact"
          className={`hover:opacity-70 transition-opacity ${textColorClass} text-xl sm:text-2xl font-extrabold uppercase tracking-tight`}
        >
          contact
        </a>
      </nav>
    </header>
  );
}


