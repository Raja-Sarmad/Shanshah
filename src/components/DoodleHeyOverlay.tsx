"use client";

import React from "react";

export default function DoodleHeyOverlay({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none pointer-events-none ${className}`}
    >
      <g stroke="#00FF38" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
        {/* H letter sketch */}
        <path d="M 25 15 L 35 110" />
        <path d="M 75 25 L 65 115" />
        <path d="M 20 65 Q 50 60 85 70" />

        {/* E letter sketch */}
        <path d="M 95 30 L 140 22" />
        <path d="M 98 28 L 90 105" />
        <path d="M 92 65 Q 115 62 135 66" />
        <path d="M 90 105 L 145 100" />

        {/* Y letter sketch */}
        <path d="M 148 20 L 180 70" />
        <path d="M 215 15 L 140 120" />

        {/* Exclamation or dynamic extra brush accent stroke */}
        <path d="M 15 105 Q 110 50 225 10" strokeWidth="6" opacity="0.9" />
      </g>
    </svg>
  );
}
