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

    // Timeline pinned scroll-driven word-by-word blur reveal
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top top",
        end: "+=300%",
        scrub: 0.8,
        pin: true,
      },
    });

    // Word-by-word blur blob to sharp text reveal
    tl.fromTo(
      words,
      {
        opacity: 0.12,
        filter: "blur(18px)",
        scaleY: 0.5,
        y: 35,
      },
      {
        opacity: 1,
        filter: "blur(0px)",
        scaleY: 1,
        y: 0,
        stagger: 0.18,
        duration: 3,
        ease: "power2.out",
      }
    );

    // Bio paragraph fade up at the end
    if (bio) {
      tl.fromTo(
        bio,
        {
          opacity: 0,
          y: 40,
          filter: "blur(8px)",
        },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1.2,
          ease: "power2.out",
        },
        "-=0.4"
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative z-30 w-full min-h-screen bg-white text-black py-28 sm:py-36 px-6 sm:px-12 flex flex-col items-center justify-center overflow-hidden select-none"
    >
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
        {/* Giant Scroll-Revealed Word-by-Word Sentence */}
        <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] font-black tracking-tighter leading-[0.95] text-center flex flex-wrap justify-center gap-x-4 sm:gap-x-6 gap-y-2 sm:gap-y-4">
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
          className="mt-14 sm:mt-20 max-w-3xl text-lg sm:text-xl md:text-2xl font-medium text-black/80 leading-relaxed text-center"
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
