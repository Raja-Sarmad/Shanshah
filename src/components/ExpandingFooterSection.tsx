"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Mail, Send, Sparkles } from "lucide-react";
import DoodleFace from "./DoodleFace";

export default function ExpandingFooterSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    const card = cardRef.current;
    const content = contentRef.current;

    if (!container || !card || !content) return;

    // Timeline for pinned scroll expansion of dark card into full screen footer
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: "+=300%",
        scrub: 0.8,
        pin: true,
      },
    });

    // 1. Black card expands to fill full viewport 100vw x 100vh
    tl.to(
      card,
      {
        width: "100vw",
        height: "100vh",
        borderRadius: "0px",
        ease: "power2.inOut",
        duration: 2,
      },
      0
    );

    // 2. Footer content inside unrolls & fades up
    tl.fromTo(
      content,
      {
        opacity: 0,
        y: 60,
        scale: 0.95,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.5,
        ease: "power2.out",
      },
      1
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen bg-white flex items-center justify-center overflow-hidden select-none"
    >
      {/* Expanding Black Card Container */}
      <div
        ref={cardRef}
        className="relative z-10 w-[280px] sm:w-[320px] h-[440px] sm:h-[480px] rounded-[40px] overflow-hidden bg-[#080808] text-white shadow-2xl flex flex-col items-center justify-center px-6 sm:px-12 md:px-20 transition-all duration-300"
      >
        {/* Subtle Background Glow Accent */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#00FF38]/10 rounded-full blur-[140px] pointer-events-none" />

        {/* Footer Unfolded Content */}
        <div
          ref={contentRef}
          className="relative z-20 w-full max-w-6xl mx-auto flex flex-col justify-between h-full py-12 sm:py-16"
        >
          {/* Top Row: Brand Header & Pulse Indicator */}
          <div className="flex items-center justify-between border-b border-white/10 pb-8">
            <div className="flex items-center gap-3">
              <DoodleFace className="w-8 h-8 sm:w-10 sm:h-10 transform -rotate-12" />
              <span className="text-xl sm:text-2xl font-black tracking-tight text-white">
                Mr. Shanshah
              </span>
            </div>

            <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono font-bold text-[#00FF38]">
              <span className="w-2 h-2 rounded-full bg-[#00FF38] animate-ping" />
              <span>AVAILABLE FOR Q3/Q4 DIRECTING</span>
            </div>
          </div>

          {/* Center Call To Action Headline */}
          <div className="my-auto py-8 sm:py-12 flex flex-col items-start gap-6">
            <span className="text-xs sm:text-sm font-mono font-bold text-[#00FF38] uppercase tracking-widest flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              <span>[ LET&apos;S CREATE UNREAL EXPERIENCES ]</span>
            </span>

            <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.9] text-white">
              LET&apos;S WORK <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500">
                TOGETHER
              </span>
            </h2>

            {/* Email Contact Button */}
            <a
              href="mailto:contact@shanshah.com"
              className="group inline-flex items-center gap-3 bg-white text-black px-8 sm:px-10 py-4 sm:py-5 rounded-full font-extrabold text-base sm:text-xl tracking-tight hover:bg-[#00FF38] transition-all duration-300 transform hover:scale-105 shadow-2xl mt-2"
            >
              <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
              <span>hello@shanshah.com</span>
              <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>

          {/* Bottom Row: Social Links & Copyright */}
          <div className="flex flex-col md:flex-row md:items-end justify-between border-t border-white/10 pt-8 gap-6">
            {/* Social Channels Grid */}
            <div className="flex items-center gap-4 sm:gap-6 flex-wrap font-mono text-xs sm:text-sm font-bold tracking-wider text-gray-400">
              {[
                { name: "INSTAGRAM", url: "#" },
                { name: "TWITTER / X", url: "#" },
                { name: "LINKEDIN", url: "#" },
                { name: "VIMEO", url: "#" },
                { name: "YOUTUBE", url: "#" },
                { name: "TELEGRAM", url: "#" },
              ].map((soc, i) => (
                <a
                  key={i}
                  href={soc.url}
                  className="hover:text-[#00FF38] transition-colors flex items-center gap-1 group"
                >
                  <span>{soc.name}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              ))}
            </div>

            {/* Copyright & Location */}
            <div className="text-right font-mono text-xs text-gray-500">
              <p>ZHESHEE STUDIO &copy; 2026. ALL RIGHTS RESERVED.</p>
              <p className="text-gray-400 mt-1">
                BUILDING WORLDS &bull; DIRECTING MADNESS
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
