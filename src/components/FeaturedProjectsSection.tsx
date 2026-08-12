"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Play, X, Sparkles, Film, Eye } from "lucide-react";
import DoodleCGOverlay from "./DoodleCGOverlay";

interface ProjectItem {
  id: number;
  title: string;
  subtitle: string;
  category: "3D & CG" | "LIVE ACTION" | "COMMERCIALS";
  tag: string;
  year: string;
  client: string;
  description: string;
  image: string;
  video: string;
  stats: { label: string; value: string }[];
}

const projectsData: ProjectItem[] = [
  {
    id: 1,
    title: "Zheshee Studio — Cyber Realm",
    subtitle: "Futuristic 3D Cinematic Teaser",
    category: "3D & CG",
    tag: "CG / 3D WORLD",
    year: "2026",
    client: "ZHESHEE LABS",
    description:
      "A high-concept cyberpunk teaser integrating real actors into real-time Unreal Engine 5 environments with volumetric lighting and photorealistic motion capture.",
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    video:
      "https://cdn.coverr.co/videos/coverr-futuristic-robot-3d-render-5384/1080p.mp4",
    stats: [
      { label: "Render Time", value: "Realtime UE5" },
      { label: "VFX Shots", value: "140+ Shots" },
      { label: "Awards", value: "FWA of the Day" },
    ],
  },
  {
    id: 2,
    title: "Unreal Avatar — NextGen",
    subtitle: "Digital Human Avatar Campaign",
    category: "LIVE ACTION",
    tag: "LIVE ACTION + CG",
    year: "2025",
    client: "META HUMAN STUDIOS",
    description:
      "Next-generation digital human commercial direction for luxury tech brand, merging physical cameras with neural mesh rendering.",
    image:
      "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1200&q=80",
    video:
      "https://assets.mixkit.co/videos/preview/mixkit-futuristic-robot-in-a-laboratory-41547-large.mp4",
    stats: [
      { label: "Resolution", value: "8K Anamorphic" },
      { label: "Character Rig", value: "MetaHuman Pro" },
      { label: "Global Reach", value: "12M Views" },
    ],
  },
  {
    id: 3,
    title: "Billy Pause Fest — Title Opening",
    subtitle: "CGI Festival Keynote Sequence",
    category: "3D & CG",
    tag: "DIRECTION + VFX",
    year: "2025",
    client: "PAUSE FESTIVAL",
    description:
      "High-octane opening title film featuring 50+ custom 3D alien organisms, fluid simulations, and custom sound design by Zheshee audio studio.",
    image:
      "https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?auto=format&fit=crop&w=1200&q=80",
    video:
      "https://cdn.coverr.co/videos/coverr-glowing-digital-network-lines-4835/1080p.mp4",
    stats: [
      { label: "Simulation", value: "Houdini FX" },
      { label: "Format", value: "IMAX 1.43:1" },
      { label: "Festival", value: "Best Title Film" },
    ],
  },
  {
    id: 4,
    title: "Yandex Search — AI Future",
    subtitle: "Generative AI Brand Experience",
    category: "COMMERCIALS",
    tag: "COMMERCIAL / CONCEPT",
    year: "2024",
    client: "YANDEX AI",
    description:
      "Global commercial exploring the surreal intersection of neural network intelligence and human creative thought.",
    image:
      "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1200&q=80",
    video:
      "https://assets.mixkit.co/videos/preview/mixkit-abstract-laser-lights-background-42981-large.mp4",
    stats: [
      { label: "AI Models", value: "Diffusion + CG" },
      { label: "Broadcast", value: "Super Bowl '25" },
      { label: "Rating", value: "Gold Lion" },
    ],
  },
];

export default function FeaturedProjectsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeFilter, setActiveFilter] = useState<string>("ALL");
  const [hoveredCardId, setHoveredCardId] = useState<number | null>(null);
  const [selectedModalProject, setSelectedModalProject] =
    useState<ProjectItem | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const cards = cardRefs.current.filter(Boolean);

    if (!section || cards.length === 0) return;

    // Entrance animation using GSAP ScrollTrigger
    gsap.fromTo(
      cards,
      {
        opacity: 0,
        y: 100,
        rotateX: 15,
        scale: 0.95,
      },
      {
        opacity: 1,
        y: 0,
        rotateX: 0,
        scale: 1,
        stagger: 0.18,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          end: "top 25%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  // 3D Tilt Effect on mouse move
  const handleMouseMove = (
    e: React.MouseEvent<HTMLDivElement>,
    index: number
  ) => {
    const card = cardRefs.current[index];
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;

    gsap.to(card, {
      rotateX: rotateX,
      rotateY: rotateY,
      duration: 0.4,
      ease: "power2.out",
      transformPerspective: 1000,
    });
  };

  const handleMouseLeave = (index: number) => {
    const card = cardRefs.current[index];
    if (!card) return;

    setHoveredCardId(null);
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: "power2.out",
    });
  };

  const filteredProjects =
    activeFilter === "ALL"
      ? projectsData
      : projectsData.filter((p) => p.category === activeFilter);

  return (
    <section
      ref={sectionRef}
      id="works"
      className="relative z-30 bg-[#080808] text-white py-28 sm:py-36 px-6 sm:px-12 md:px-16 overflow-hidden select-none"
    >
      {/* Subtle Background Glow Spheres */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#00FF38]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-10 mb-14 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-[#00FF38]" />
              <span className="text-[#00FF38] font-mono text-xs sm:text-sm tracking-widest uppercase font-bold">
                [ SELECTED DIRECTING &amp; CG WORKS ]
              </span>
            </div>

            <div className="relative inline-block">
              <h2 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter text-white">
                Featured Projects
              </h2>
              <DoodleCGOverlay className="absolute -bottom-4 right-0 w-36 sm:w-48 h-auto pointer-events-none opacity-80" />
            </div>
          </div>

          <p className="text-gray-400 text-base sm:text-lg max-w-md leading-relaxed">
            Commercials, CG characters, music videos, and experimental visual
            worlds created with Unreal Engine &amp; Cinema 4D.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex items-center gap-3 mb-12 overflow-x-auto pb-2 scrollbar-none">
          {["ALL", "3D & CG", "LIVE ACTION", "COMMERCIALS"].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-full text-xs font-mono font-bold tracking-wider transition-all duration-300 ${
                activeFilter === filter
                  ? "bg-[#00FF38] text-black shadow-lg shadow-[#00FF38]/20 scale-105"
                  : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/10"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* 4 Epic Project Cards Grid (2x2) */}
        <div
          ref={cardsContainerRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12"
        >
          {filteredProjects.map((project, index) => {
            const isHovered = hoveredCardId === project.id;

            return (
              <div
                key={project.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                onMouseMove={(e) => handleMouseMove(e, index)}
                onMouseEnter={() => setHoveredCardId(project.id)}
                onMouseLeave={() => handleMouseLeave(index)}
                onClick={() => setSelectedModalProject(project)}
                className="group cursor-pointer relative flex flex-col justify-between bg-zinc-950/80 border border-white/10 hover:border-[#00FF38]/50 rounded-[2.5rem] p-6 sm:p-8 transition-all duration-500 hover:shadow-2xl hover:shadow-[#00FF38]/10"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Neon Glow Hover Border Accent */}
                <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-tr from-[#00FF38]/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {/* Card Media Preview Container */}
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2rem] bg-zinc-900 mb-6 group-hover:shadow-2xl transition-all">
                  {/* Base Image */}
                  <img
                    src={project.image}
                    alt={project.title}
                    className={`w-full h-full object-cover transition-transform duration-700 ${
                      isHovered ? "scale-110 blur-sm" : "scale-100"
                    }`}
                  />

                  {/* Hover Video Preview Loop */}
                  {isHovered && (
                    <video
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="absolute inset-0 w-full h-full object-cover z-10 transition-opacity duration-500 animate-fade-in"
                    >
                      <source src={project.video} type="video/mp4" />
                    </video>
                  )}

                  {/* Dark Vignette Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-20" />

                  {/* Category Tag Badge (Top Right) */}
                  <div className="absolute top-4 right-4 z-30">
                    <span className="px-3.5 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider bg-black/70 backdrop-blur-md text-[#00FF38] border border-[#00FF38]/40 shadow-md">
                      {project.tag}
                    </span>
                  </div>

                  {/* Floating Action Button (Center on Hover) */}
                  <div className="absolute inset-0 z-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-105">
                    <div className="flex items-center gap-2 bg-[#00FF38] text-black px-6 py-3 rounded-full font-extrabold text-sm tracking-wide shadow-2xl">
                      <Play className="w-4 h-4 fill-black" />
                      <span>EXPLORE CASE STUDY</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Card Title & Info */}
                <div className="relative z-30 flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-semibold text-gray-500 uppercase tracking-widest">
                      {project.client} &bull; {project.year}
                    </span>
                    <ArrowUpRight className="w-5 h-5 text-gray-500 group-hover:text-[#00FF38] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white group-hover:text-[#00FF38] transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-sm text-gray-400 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Case Study Modal Popup */}
      {selectedModalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/90 backdrop-blur-xl animate-fade-in">
          <div className="relative w-full max-w-5xl bg-zinc-950 border border-white/15 rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
            {/* Modal Header Bar */}
            <div className="flex items-center justify-between p-6 border-b border-white/10 bg-zinc-900/60">
              <div className="flex items-center gap-3">
                <Film className="w-5 h-5 text-[#00FF38]" />
                <span className="text-xs font-mono font-bold tracking-widest text-[#00FF38] uppercase">
                  {selectedModalProject.tag} &bull; {selectedModalProject.year}
                </span>
              </div>

              <button
                onClick={() => setSelectedModalProject(null)}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content Scroll Area */}
            <div className="p-6 sm:p-10 overflow-y-auto space-y-8">
              {/* Big Video Banner */}
              <div className="relative aspect-[16/9] w-full rounded-[2rem] overflow-hidden bg-black shadow-2xl">
                <video
                  autoPlay
                  loop
                  muted
                  controls
                  className="w-full h-full object-cover"
                >
                  <source src={selectedModalProject.video} type="video/mp4" />
                </video>
              </div>

              {/* Title & Description */}
              <div>
                <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-3">
                  {selectedModalProject.title}
                </h2>
                <p className="text-gray-300 text-lg leading-relaxed">
                  {selectedModalProject.description}
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/10">
                {selectedModalProject.stats.map((st, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-2xl bg-zinc-900/70 border border-white/5"
                  >
                    <span className="text-xs font-mono text-gray-500 uppercase block mb-1">
                      {st.label}
                    </span>
                    <span className="text-xl font-bold text-[#00FF38]">
                      {st.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
