"use client";

import React from "react";

export default function DoodleCGOverlay({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none pointer-events-none ${className}`}
    >
      <g stroke="#00FF38" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
        {/* C letter stroke */}
        <path d="M 50 20 C 20 20 15 65 48 68 C 60 69 68 60 70 52" />

        {/* G letter stroke */}
        <path d="M 125 22 C 95 18 85 68 118 68 C 135 68 140 50 140 45 L 115 45" />

        {/* Dynamic accent underline brush stroke */}
        <path d="M 10 75 Q 85 65 150 82" strokeWidth="5" opacity="0.9" />
      </g>
    </svg>
  );
}
