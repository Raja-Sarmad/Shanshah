"use client";

import React, { useState, useEffect } from "react";
import { ArrowUpRight, ArrowUp, Mail, Sparkles, Send, Check } from "lucide-react";
import DoodleFace from "./DoodleFace";

export default function FooterSection() {
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("hello@shanshah.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-30 bg-[#050505] text-white border-t border-white/10 overflow-hidden pt-20 pb-10 px-6 sm:px-12 lg:px-16 select-none">
      {/* Background Radial Glow Accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#00FF38]/10 rounded-full blur-[200px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Top CTA Banner Section */}
        <div className="bg-zinc-950/80 border border-white/10 hover:border-[#00FF38]/40 rounded-[2.5rem] p-8 sm:p-14 mb-20 relative overflow-hidden transition-all duration-500 shadow-2xl">
          {/* Subtle Corner Glow */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-to-bl from-[#00FF38]/15 via-transparent to-transparent pointer-events-none rounded-[2.5rem]" />

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10">
            <div className="flex flex-col items-start gap-4 max-w-2xl">
              {/* Status Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono font-bold text-[#00FF38]">
                <span className="w-2 h-2 rounded-full bg-[#00FF38] animate-ping" />
                <span>AVAILABLE FOR NEW DIRECTING &amp; CG PROJECTS</span>
              </div>

              {/* Massive CTA Headline */}
              <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tighter text-white leading-[0.95]">
                LET&apos;S BUILD <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00FF38] via-white to-gray-400">
                  UNREAL WORLDS
                </span>
              </h2>

              <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-lg mt-1">
                Got a commercial, CGI film, or experimental visual world in mind? Let&apos;s turn impossible ideas into cinematic reality.
              </p>
            </div>

            {/* Interactive Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 shrink-0">
              {/* Direct Mailto Button */}
              <a
                href="mailto:hello@shanshah.com"
                className="group inline-flex items-center justify-center gap-3 bg-[#00FF38] text-black px-8 py-4 rounded-full font-black text-base tracking-tight hover:bg-white transition-all duration-300 transform hover:scale-105 shadow-xl shadow-[#00FF38]/20"
              >
                <Mail className="w-5 h-5 fill-black" />
                <span>START A PROJECT</span>
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>

              {/* Copy Email Button */}
              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/15 text-white px-6 py-4 rounded-full font-mono text-xs font-bold tracking-wider transition-all duration-300"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#00FF38]" />
                    <span className="text-[#00FF38]">COPIED TO CLIPBOARD!</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-gray-400" />
                    <span>COPY EMAIL</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Main Footer Multi-Column Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-white/10">
          {/* Column 1: Brand & Logo (Spans 2 cols on desktop) */}
          <div className="lg:col-span-2 flex flex-col items-start gap-4 pr-4">
            <div className="flex items-center gap-3">
              <DoodleFace className="w-8 h-8 transform -rotate-12 hover:scale-110 transition-transform duration-300" />
              <span className="text-2xl font-black tracking-tighter text-white">
                SHANSHAH
              </span>
            </div>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              Director &amp; Creative Lead. Founder of ZHESHEE studio. Blending live action, CGI, and real-time game tech into unmissable visual stories.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-gray-500 mt-2">
              <Sparkles className="w-3.5 h-3.5 text-[#00FF38]" />
              <span>ZHESHEE LABS &bull; EST. 2026</span>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="flex flex-col gap-3">
            <span className="text-xs font-mono font-bold text-[#00FF38] uppercase tracking-widest">
              NAVIGATION
            </span>
            <ul className="flex flex-col gap-2 text-sm font-medium text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Home / Hero
                </a>
              </li>
              <li>
                <a href="#works" className="hover:text-white transition-colors">
                  Featured Projects
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  About Shanshah
                </a>
              </li>
              <li>
                <a href="mailto:hello@shanshah.com" className="hover:text-white transition-colors">
                  Contact &amp; Inquiries
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Expertise */}
          <div className="flex flex-col gap-3">
            <span className="text-xs font-mono font-bold text-[#00FF38] uppercase tracking-widest">
              EXPERTISE
            </span>
            <ul className="flex flex-col gap-2 text-sm font-medium text-gray-400">
              <li>Commercial Direction</li>
              <li>3D &amp; CGI Animation</li>
              <li>Unreal Engine 5 Realtime</li>
              <li>Character Design &amp; VFX</li>
              <li>Game Cinematics</li>
            </ul>
          </div>

          {/* Column 4: Social Channels */}
          <div className="flex flex-col gap-3">
            <span className="text-xs font-mono font-bold text-[#00FF38] uppercase tracking-widest">
              CONNECT
            </span>
            <ul className="flex flex-col gap-2 text-sm font-medium text-gray-400">
              {[
                { name: "Instagram", url: "https://instagram.com" },
                { name: "X / Twitter", url: "https://twitter.com" },
                { name: "LinkedIn", url: "https://linkedin.com" },
                { name: "Vimeo", url: "https://vimeo.com" },
                { name: "YouTube", url: "https://youtube.com" },
              ].map((soc, i) => (
                <li key={i}>
                  <a
                    href={soc.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1 hover:text-[#00FF38] transition-colors"
                  >
                    <span>{soc.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright, Time, Scroll to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-gray-500">
          <p>&copy; {new Date().getFullYear()} ZHESHEE STUDIO. ALL RIGHTS RESERVED.</p>

          <div className="flex items-center gap-6">
            {time && (
              <span className="text-gray-400 hidden sm:inline-block">
                LOCAL TIME: <strong className="text-white font-bold">{time}</strong>
              </span>
            )}

            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 text-gray-400 hover:text-[#00FF38] transition-colors group cursor-pointer"
            >
              <span>BACK TO TOP</span>
              <div className="w-7 h-7 rounded-full bg-white/5 border border-white/10 group-hover:border-[#00FF38] flex items-center justify-center transition-colors">
                <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
