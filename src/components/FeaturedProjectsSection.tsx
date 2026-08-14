"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Play, X, Sparkles, Film } from "lucide-react";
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
    title: "Zheshee — Cyber Realm",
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
      { label: "Render Engine", value: "Realtime UE5" },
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
    client: "META HUMAN",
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
    title: "Billy Pause Fest",
    subtitle: "CGI Festival Keynote Sequence",
    category: "3D & CG",
    tag: "DIRECTION + VFX",
    year: "2025",
    client: "PAUSE FEST",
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
    title: "Yandex Search — AI",
    subtitle: "Generative AI Brand Experience",
    category: "COMMERCIALS",
    tag: "COMMERCIAL",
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

    // Snappy entrance animation
    gsap.fromTo(
      cards,
      {
        opacity: 0,
        y: 60,
        scale: 0.96,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        stagger: 0.12,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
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

    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;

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
      duration: 0.5,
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
      className="relative z-30 bg-[#080808] text-white py-24 sm:py-32 px-4 sm:px-8 md:px-12 overflow-hidden select-none"
    >
      {/* Background Radial Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#00FF38]/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-8 mb-10 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-[#00FF38]" />
              <span className="text-[#00FF38] font-mono text-xs tracking-widest uppercase font-bold">
                [ SELECTED DIRECTING &amp; CG WORKS ]
              </span>
            </div>

            <div className="relative inline-block">
              <h2 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter text-white">
                Featured Projects
              </h2>
              <DoodleCGOverlay className="absolute -bottom-3 right-0 w-32 sm:w-40 h-auto pointer-events-none opacity-80" />
            </div>
          </div>

          <p className="text-gray-400 text-sm sm:text-base max-w-md leading-relaxed">
            Commercials, CG characters, music videos, and experimental visual
            worlds created with Unreal Engine &amp; Cinema 4D.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex items-center gap-2.5 mb-10 overflow-x-auto pb-2 scrollbar-none">
          {["ALL", "3D & CG", "LIVE ACTION", "COMMERCIALS"].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-full text-xs font-mono font-bold tracking-wider transition-all duration-300 ${
                activeFilter === filter
                  ? "bg-[#00FF38] text-black shadow-lg shadow-[#00FF38]/20 scale-105"
                  : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/10"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* 4 Cards in 1 Row Grid Layout on Desktop */}
        <div
          ref={cardsContainerRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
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
                className="group cursor-pointer relative flex flex-col justify-between bg-zinc-950/90 border border-white/10 hover:border-[#00FF38]/60 rounded-[2rem] p-4 sm:p-5 transition-all duration-500 hover:shadow-2xl hover:shadow-[#00FF38]/15 transform-gpu"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Glow Overlay */}
                <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-tr from-[#00FF38]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {/* Card Media Preview Container */}
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] bg-zinc-900 mb-4 group-hover:shadow-2xl transition-all">
                  {/* Base Image */}
                  <img
                    src={project.image}
                    alt={project.title}
                    className={`w-full h-full object-cover transition-transform duration-700 ${
                      isHovered ? "scale-110 blur-sm" : "scale-100"
                    }`}
                  />

                  {/* Video Preview Loop on Hover */}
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

                  {/* Gradient Vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent z-20" />

                  {/* Tag Badge */}
                  <div className="absolute top-3 right-3 z-30">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold tracking-wider bg-black/80 backdrop-blur-md text-[#00FF38] border border-[#00FF38]/40 shadow-md">
                      {project.tag}
                    </span>
                  </div>

                  {/* Action Play Button Overlay */}
                  <div className="absolute inset-0 z-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-105">
                    <div className="flex items-center gap-1.5 bg-[#00FF38] text-black px-4 py-2 rounded-full font-extrabold text-xs tracking-wide shadow-2xl">
                      <Play className="w-3.5 h-3.5 fill-black" />
                      <span>CASE STUDY</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  {/* Bottom Quick Title on Image */}
                  <div className="absolute bottom-3 left-3 right-3 z-30 flex items-center justify-between text-white">
                    <span className="text-[10px] font-mono font-semibold text-gray-300 uppercase tracking-wider">
                      {project.client}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-[#00FF38]">
                      {project.year}
                    </span>
                  </div>
                </div>

                {/* Card Meta Content */}
                <div className="relative z-30 flex flex-col gap-1.5 px-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg sm:text-xl font-extrabold tracking-tight text-white group-hover:text-[#00FF38] transition-colors leading-tight line-clamp-1">
                      {project.title}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-[#00FF38] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 ml-1" />
                  </div>

                  <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed font-normal">
                    {project.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Case Study Modal Popup */}
      {selectedModalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-xl animate-fade-in">
          <div className="relative w-full max-w-4xl bg-zinc-950 border border-white/15 rounded-[2rem] overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-white/10 bg-zinc-900/70">
              <div className="flex items-center gap-2.5">
                <Film className="w-4 h-4 text-[#00FF38]" />
                <span className="text-xs font-mono font-bold tracking-widest text-[#00FF38] uppercase">
                  {selectedModalProject.tag} &bull; {selectedModalProject.year}
                </span>
              </div>

              <button
                onClick={() => setSelectedModalProject(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content Body */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
              <div className="relative aspect-[16/9] w-full rounded-[1.5rem] overflow-hidden bg-black shadow-2xl">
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

              <div>
                <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-white mb-2">
                  {selectedModalProject.title}
                </h2>
                <p className="text-gray-300 text-base leading-relaxed">
                  {selectedModalProject.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-white/10">
                {selectedModalProject.stats.map((st, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-xl bg-zinc-900/80 border border-white/5"
                  >
                    <span className="text-[10px] font-mono text-gray-400 uppercase block mb-1">
                      {st.label}
                    </span>
                    <span className="text-base font-bold text-[#00FF38]">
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

