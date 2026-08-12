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

    // Snappy & responsive scroll-driven word reveal
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: "+=180%", // Snappy scroll distance
        scrub: 0.5, // Responsive scrub physics
        pin: true,
      },
    });

    // Word-by-word upward slide + blur-to-clear reveal
    tl.fromTo(
      words,
      {
        opacity: 0.12,
        filter: "blur(14px)",
        y: 40,
        scale: 0.95,
      },
      {
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
        scale: 1,
        stagger: 0.1,
        duration: 1.5,
        ease: "power2.out",
      }
    );

    // Bio paragraph slides up smoothly at the end
    if (bio) {
      tl.fromTo(
        bio,
        {
          opacity: 0,
          y: 30,
          filter: "blur(6px)",
        },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.8,
          ease: "power2.out",
        },
        "-=0.3"
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative z-30 w-full min-h-screen bg-white text-black py-20 sm:py-28 px-4 sm:px-8 md:px-12 flex flex-col items-center justify-center overflow-hidden select-none"
    >
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
        {/* Fully responsive headline typography */}
        <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-[5rem] font-black tracking-tighter leading-[1.05] text-center flex flex-wrap justify-center gap-x-2 sm:gap-x-4 gap-y-1.5 sm:gap-y-2.5">
          {headlineWords.map((word, index) => (
            <span
              key={index}
              ref={(el) => {
                wordsRef.current[index] = el;
              }}
              className="inline-block transition-all duration-200 origin-bottom"
            >
              {word}
            </span>
          ))}
        </h2>

        {/* Subheading / Bio Paragraph */}
        <p
          ref={bioRef}
          className="mt-10 sm:mt-14 max-w-3xl text-base sm:text-lg md:text-xl font-medium text-black/80 leading-relaxed text-center px-2"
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
