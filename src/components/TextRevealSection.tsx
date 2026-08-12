"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const headlineWords = [
  "I've",
  "directed",
  "The",
  "Spark",
  "short,",
  "the",
  "Winline,",
  "and",
  "Haval.",
  "Cinematics",
  "for",
  "Dota2,",
  "Rush",
  "Royale,",
  "Iron",
  "Harvest,",
  "Hero",
  "Wars",
  "—",
  "and",
  "moooore",
];

export default function TextRevealSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const wordsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const bioRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    const words = wordsRef.current.filter(Boolean);
    const bio = bioRef.current;

    if (!container || words.length === 0) return;

    // Timeline for slow, ultra-smooth scroll-driven upward word reveal
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: "+=550%", // Longer scroll distance for slow, gradual reveal
        scrub: 1.2, // Butter-smooth scrub physics
        pin: true,
      },
    });

    // Word-by-word upward slide + blur-to-clear reveal
    tl.fromTo(
      words,
      {
        opacity: 0.1,
        filter: "blur(18px)",
        y: 85, // Starts lower down for upward movement on scroll
        scale: 0.92,
      },
      {
        opacity: 1,
        filter: "blur(0px)",
        y: 0, // Slides smoothly up to resting position
        scale: 1,
        stagger: 0.22,
        duration: 4,
        ease: "power2.out",
      }
    );

    // Bio paragraph slides up smoothly at the end
    if (bio) {
      tl.fromTo(
        bio,
        {
          opacity: 0,
          y: 50,
          filter: "blur(8px)",
        },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1.5,
          ease: "power2.out",
        },
        "-=0.5"
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative z-30 w-full min-h-screen bg-white text-black py-24 sm:py-32 px-6 sm:px-12 flex flex-col items-center justify-center overflow-hidden select-none"
    >
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
        {/* Slightly reduced, compact font size headline */}
        <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-black tracking-tighter leading-[1.0] text-center flex flex-wrap justify-center gap-x-3 sm:gap-x-5 gap-y-2 sm:gap-y-3">
          {headlineWords.map((word, index) => (
            <span
              key={index}
              ref={(el) => {
                wordsRef.current[index] = el;
              }}
              className="inline-block transition-all duration-300 origin-bottom"
            >
              {word}
            </span>
          ))}
        </h2>

        {/* Subheading / Bio Paragraph */}
        <p
          ref={bioRef}
          className="mt-12 sm:mt-16 max-w-3xl text-lg sm:text-xl md:text-2xl font-medium text-black/80 leading-relaxed text-center"
        >
          I&apos;m also the founder of{" "}
          <strong className="font-extrabold text-black">Roar Games</strong>,
          where we&apos;re building{" "}
          <strong className="font-extrabold text-black">
            Tenet of the Spark
          </strong>{" "}
          &mdash; an action adventure game with world-switching mechanics. And
          dad to two cool kids who know every single one of these projects and
          a husband to wonderful girl who gives me the space to keep creating
          all of this madness.
        </p>
      </div>
    </section>
  );
}
