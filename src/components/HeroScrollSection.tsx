"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import DoodleHeyOverlay from "./DoodleHeyOverlay";
import DoodleFace from "./DoodleFace";
import DoodleCGOverlay from "./DoodleCGOverlay";
import Navbar from "./Navbar";
import { ArrowUpRight } from "lucide-react";

interface HeroScrollSectionProps {
  videoSrc?: string;
}

const projects = [
  { id: 1, title: "billy pause fest", hasCG: true },
  { id: 2, title: "yandex search", hasCG: false },
  { id: 3, title: "winline", hasCG: false },
  { id: 4, title: "the spark", hasCG: false },
  { id: 5, title: "haval", hasCG: false },
  { id: 6, title: "t-mobile", hasCG: false },
  { id: 7, title: "33+ cases", hasCG: false },
];

export default function HeroScrollSection({
  videoSrc = "/hero.mp4",
}: HeroScrollSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftContentRef = useRef<HTMLDivElement>(null);
  const rightContentRef = useRef<HTMLDivElement>(null);
  const videoWrapperRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const overlayDarkRef = useRef<HTMLDivElement>(null);
  const worksContainerRef = useRef<HTMLDivElement>(null);
  const projectItemsRef = useRef<(HTMLDivElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [navTextColor, setNavTextColor] = useState("text-black");

  const currentActive = hoveredIndex !== null ? hoveredIndex : activeIndex;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    const leftCol = leftContentRef.current;
    const rightCol = rightContentRef.current;
    const videoWrap = videoWrapperRef.current;
    const scrollInd = scrollIndicatorRef.current;
    const darkOverlay = overlayDarkRef.current;
    const worksContainer = worksContainerRef.current;

    if (!container || !videoWrap) return;

    // Timeline for full pinned animation lifecycle (Open -> Fullscreen -> List -> Close -> Next Section)
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: "+=550%",
        scrub: 0.8,
        pin: true,
        onUpdate: (self) => {
          // Navbar text color switching
          if (self.progress > 0.12 && self.progress < 0.88) {
            setNavTextColor("text-white");
          } else {
            setNavTextColor("text-black");
          }

          // Active item calculation as user scrolls through works list
          if (self.progress > 0.25 && self.progress < 0.7) {
            const listProgress = (self.progress - 0.25) / 0.45;
            const calculatedIdx = Math.min(
              projects.length - 1,
              Math.max(0, Math.floor(listProgress * projects.length))
            );
            setActiveIndex(calculatedIdx);
          }
        },
      },
    });

    // Background color transition from white to deep black as video expands
    tl.to(
      container,
      {
        backgroundColor: "#080808",
        duration: 1.5,
        ease: "power2.inOut",
      },
      0.5
    );

    // --- PHASE 1: Hero Text Fade Out & Video Expand to Fullscreen ---
    tl.to(
      leftCol,
      {
        x: -220,
        opacity: 0,
        ease: "power2.inOut",
        duration: 1,
      },
      0
    );

    tl.to(
      rightCol,
      {
        x: 220,
        opacity: 0,
        ease: "power2.inOut",
        duration: 1,
      },
      0
    );

    tl.to(
      scrollInd,
      {
        opacity: 0,
        y: 40,
        duration: 0.5,
      },
      0
    );

    // Video card expands to 100vw x 100vh fullscreen
    tl.to(
      videoWrap,
      {
        width: "100vw",
        height: "100vh",
        borderRadius: "0px",
        ease: "power2.inOut",
        duration: 2,
      },
      0
    );

    // Dark gradient overlay over video
    tl.to(
      darkOverlay,
      {
        opacity: 0.5,
        duration: 1,
      },
      1
    );

    // --- PHASE 2: Works List Enters from Off-Screen Bottom ---
    if (worksContainer) {
      tl.fromTo(
        worksContainer,
        {
          opacity: 0,
          y: "100vh",
        },
        {
          opacity: 1,
          y: 0,
          duration: 2.5,
          ease: "power2.out",
        },
        1.5
      );

      // --- PHASE 3: Works List Moves Up & Fades Out ---
      tl.to(
        worksContainer,
        {
          opacity: 0,
          y: -120,
          duration: 1.5,
          ease: "power2.in",
        },
        4.2
      );
    }

    // --- PHASE 4: Video Closing / Shrinking Animation into Next Section ---
    tl.to(
      videoWrap,
      {
        width: "320px",
        height: "460px",
        borderRadius: "40px",
        opacity: 0,
        scale: 0.85,
        ease: "power2.inOut",
        duration: 1.8,
      },
      4.5
    );

    tl.to(
      darkOverlay,
      {
        opacity: 0.95,
        duration: 1.5,
      },
      4.5
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div className="relative">
      {/* Top Floating Header */}
      <Navbar textColorClass={navTextColor} />

      {/* Main Pinned Hero Section */}
      <section
        ref={containerRef}
        className="relative w-full h-screen overflow-hidden bg-white flex items-center justify-center"
      >
        {/* Expanded Center Video Container */}
        <div
          ref={videoWrapperRef}
          className="absolute z-10 w-[260px] sm:w-[290px] md:w-[310px] h-[440px] sm:h-[480px] rounded-[40px] overflow-hidden shadow-2xl transition-all duration-300 ease-out bg-black flex items-center justify-center"
        >
          {/* Public /hero.mp4 Video Background */}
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

          {/* Dark Overlay over video */}
          <div
            ref={overlayDarkRef}
            className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20 opacity-0 pointer-events-none transition-opacity"
          />

          {/* Left-Side Works Stacked List (Enters from bottom on scroll) */}
          <div
            ref={worksContainerRef}
            className="absolute bottom-6 sm:bottom-10 left-6 sm:left-12 md:left-16 z-30 opacity-0 pointer-events-auto flex flex-col items-start gap-1.5 sm:gap-2 max-w-3xl select-none"
          >
            {projects.map((item, idx) => {
              const isSelected = currentActive === idx;

              return (
                <div
                  key={item.id}
                  ref={(el) => {
                    projectItemsRef.current[idx] = el;
                  }}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className="relative group cursor-pointer transition-all duration-300 transform origin-left py-0.5 flex items-center gap-3"
                >
                  {/* Neon Green CG Overlay Accent */}
                  {item.hasCG && (
                    <DoodleCGOverlay className="absolute -top-7 left-28 sm:left-40 w-28 sm:w-36 h-auto z-40 transform -rotate-12 pointer-events-none" />
                  )}

                  {/* Active/Hovered item turns into white blob badge + VIEW PROJECT button */}
                  <div className="relative flex items-center gap-3 flex-wrap sm:flex-nowrap">
                    <h2
                      className={`text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter transition-all duration-300 ${
                        isSelected
                          ? "text-black bg-white px-5 sm:px-7 py-1.5 rounded-[3rem] shadow-2xl inline-block transform -rotate-1"
                          : "text-white/40 hover:text-white/90"
                      }`}
                    >
                      {item.title}
                    </h2>

                    {/* VIEW PROJECT Button Badge */}
                    {isSelected && (
                      <div className="inline-flex items-center gap-1.5 bg-white text-black px-3.5 py-1.5 text-xs sm:text-sm font-mono font-black uppercase tracking-wider rounded border border-black shadow-lg animate-fade-in">
                        <span>VIEW PROJECT</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Initial 3-Column Hero Layout */}
        <div className="relative z-20 w-full max-w-7xl px-6 sm:px-12 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12 items-center pointer-events-none">
          {/* Left Column: 3 separate lines - Hey / I'm / Shanshah */}
          <div
            ref={leftContentRef}
            className="flex flex-col items-start justify-center select-none pointer-events-auto pr-2 sm:pr-6 max-w-md"
          >
            <div className="relative">
              {/* Green Doodle Brush Overlay over "Hey" */}
              <DoodleHeyOverlay className="absolute -top-7 -left-5 w-36 sm:w-48 h-auto z-20 transform -rotate-6" />

              <h1 className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter text-black leading-[0.9] whitespace-nowrap">
                Hey <br />
                I&apos;m <br />
                Shanshah
              </h1>
            </div>
          </div>

          {/* Center Column Spacer */}
          <div className="hidden md:block h-[500px]" />

          {/* Right Column: Neon spiky doodle face & bio paragraph */}
          <div
            ref={rightContentRef}
            className="flex flex-col items-start justify-center text-left max-w-sm ml-auto select-none pointer-events-auto"
          >
            {/* Neon Green Spiky Face */}
            <DoodleFace className="w-16 h-16 sm:w-20 sm:h-20 mb-6 transform hover:scale-110 transition-transform duration-300" />

            <p className="text-base sm:text-lg font-medium text-black/90 leading-relaxed tracking-tight">
              Director &amp; Creative Lead. Founder of{" "}
              <strong className="font-extrabold text-black">
                ZHESHEE studio
              </strong>
              . I mix live action with CG &mdash; building worlds, inventing
              characters, making things that shouldn&apos;t exist look real. Or
              unreal. As long as you can&apos;t stop looking at it
            </p>
          </div>
        </div>

        {/* Bottom Scroll Indicator Badge */}
        <div
          ref={scrollIndicatorRef}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-black/10 bg-white/80 backdrop-blur-md text-xs font-semibold text-gray-500 shadow-sm animate-pulse"
        >
          <span className="w-2 h-2 rounded-full bg-[#00FF38] animate-ping" />
          <span>scroll</span>
        </div>
      </section>
    </div>
  );
}
