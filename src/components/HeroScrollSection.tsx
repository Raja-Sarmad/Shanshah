"use client";

import React, { useRef } from "react";
import DoodleHeyOverlay from "./DoodleHeyOverlay";
import DoodleFace from "./DoodleFace";
import Navbar from "./Navbar";

interface HeroScrollSectionProps {
  videoSrc?: string;
}

export default function HeroScrollSection({
  videoSrc = "/hero.mp4",
}: HeroScrollSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div className="relative">
      {/* Top Floating Header */}
      <Navbar textColorClass="text-black" />

      {/* Main Hero Section */}
      <section
        ref={containerRef}
        className="relative w-full min-h-screen py-24 md:py-0 overflow-hidden bg-white flex items-center justify-center select-none"
      >
        {/* Subtle Background Accent */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-[#00FF38]/10 rounded-full blur-[140px] pointer-events-none" />

        {/* 3-Column Hero Layout */}
        <div className="relative z-20 w-full max-w-7xl px-6 sm:px-10 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-center">
          {/* Left Column: 3 separate lines - Hey / I'm / Shanshah */}
          <div className="flex flex-col items-start justify-center pr-2 sm:pr-6 max-w-md">
            <div className="relative">
              {/* Green Doodle Brush Overlay over "Hey" */}
              <DoodleHeyOverlay className="absolute -top-6 -left-4 w-32 sm:w-44 h-auto z-20 transform -rotate-6 pointer-events-none" />

              <h1 className="text-4xl sm:text-6xl md:text-5xl lg:text-7xl font-black tracking-tighter text-black leading-[0.9] whitespace-nowrap">
                Hey <br />
                I&apos;m <br />
                Shanshah
              </h1>
            </div>
          </div>

          {/* Center Column: Video Card Preview */}
          <div className="flex items-center justify-center my-4 md:my-0">
            <div className="relative w-[260px] sm:w-[290px] md:w-[310px] h-[400px] sm:h-[450px] rounded-[36px] overflow-hidden shadow-2xl bg-black border border-black/10 group transform transition-transform duration-500 hover:scale-[1.02]">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              >
                <source src={videoSrc} type="video/mp4" />
                <source src="/hero.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 pointer-events-none" />
            </div>
          </div>

          {/* Right Column: Neon spiky doodle face & bio paragraph */}
          <div className="flex flex-col items-start justify-center text-left max-w-sm ml-auto">
            {/* Neon Green Spiky Face */}
            <DoodleFace className="w-14 h-14 sm:w-20 sm:h-20 mb-4 sm:mb-6 transform hover:scale-110 transition-transform duration-300 cursor-pointer" />

            <p className="text-sm sm:text-lg font-medium text-black/90 leading-relaxed tracking-tight">
              Director &amp; Creative Lead. Founder of{" "}
              <strong className="font-extrabold text-black">
                ZHESHEE studio
              </strong>
              . I mix live action with CG &mdash; building worlds, inventing
              characters, making things that shouldn&apos;t exist look real. Or
              unreal. As long as you can&apos;t stop looking at it.
            </p>
          </div>
        </div>

        {/* Bottom Scroll Indicator Badge */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-4 py-1.5 rounded-full border border-black/10 bg-white/80 backdrop-blur-md text-[11px] font-mono font-bold text-black/70 shadow-sm animate-pulse">
          <span className="w-2 h-2 rounded-full bg-[#00FF38] animate-ping" />
          <span className="uppercase tracking-wider">SCROLL TO EXPLORE</span>
        </div>
      </section>
    </div>
  );
}

