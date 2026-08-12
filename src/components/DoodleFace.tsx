"use client";

import React from "react";

export default function DoodleFace({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none ${className}`}
    >
      <g stroke="#00FF38" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Spiky Hair */}
        <path d="M 20 45 L 12 25 L 28 35 L 32 10 L 44 28 L 52 5 L 62 26 L 75 10 L 78 32 L 90 22 L 82 45" />

        {/* Face Outline */}
        <path d="M 20 45 C 15 65 18 95 50 95 C 82 95 85 65 80 45" />

        {/* Left Eye */}
        <path d="M 32 55 Q 38 48 44 55" />
        <circle cx="38" cy="56" r="1.5" fill="#00FF38" />

        {/* Right Eye */}
        <path d="M 58 55 Q 64 48 70 55" />
        <circle cx="64" cy="56" r="1.5" fill="#00FF38" />

        {/* Wide Grinning Mouth */}
        <path d="M 30 70 Q 50 90 70 70 Z" fill="#00FF38" fillOpacity="0.1" />
        <path d="M 30 70 Q 50 90 70 70" />
        <path d="M 30 70 L 70 70" />
        
        {/* Teeth Lines */}
        <path d="M 40 70 L 40 78" />
        <path d="M 50 70 L 50 80" />
        <path d="M 60 70 L 60 78" />
      </g>
    </svg>
  );
}
