"use client";

import Image from "next/image";
import React, { useState } from "react";

const BANNER_SCREENS = [
  {
    src: "/projects/pupperazy/screens/banner-medical.png",
    label: "Medical History",
    offsetClass: "translate-y-6 -rotate-2 scale-[0.92] opacity-80",
  },
  {
    src: "/projects/pupperazy/screens/banner-points.png",
    label: "Point System",
    offsetClass: "translate-y-2 -rotate-1 scale-[0.96] opacity-90",
  },
  {
    src: "/projects/pupperazy/screens/banner-home.png",
    label: "Booking & Services",
    offsetClass: "-translate-y-2 scale-[1.03] z-20 opacity-100",
  },
  {
    src: "/projects/pupperazy/screens/banner-learn.png",
    label: "Learning Modules",
    offsetClass: "translate-y-2 rotate-1 scale-[0.96] opacity-90",
  },
  {
    src: "/projects/pupperazy/screens/banner-booking.png",
    label: "Booking Confirmed",
    offsetClass: "translate-y-6 rotate-2 scale-[0.92] opacity-80",
  },
];

export function PupperazyDisplayBanner() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <div className="relative flex w-full items-center justify-center py-6 sm:py-8">
      {/* Subtle warm ambient glow directly on canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 60% at 50% 50%, rgba(242, 153, 74, 0.12), transparent 72%)",
        }}
      />

      {/* 5-screen staggered product display floating directly on canvas */}
      <div className="relative z-10 flex items-center justify-center gap-2.5 sm:gap-4">
        {BANNER_SCREENS.map((screen, idx) => {
          const isHovered = hoveredIdx === idx;
          return (
            <div
              key={screen.label}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className={`relative aspect-[9/19.5] h-[250px] shrink-0 rounded-[18px] border bg-white shadow-[0_24px_60px_rgba(0,0,0,0.85)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-[325px] sm:rounded-[22px] ${
                isHovered
                  ? "z-30 -translate-y-3 scale-[1.06] border-[#f2994a]/70 opacity-100"
                  : `border-white/15 ${screen.offsetClass}`
              } ${idx === 0 || idx === 4 ? "hidden sm:block" : ""}`}
            >
              {/* Arrow tooltip above hovered screen */}
              {isHovered && (
                <div className="pointer-events-none absolute -top-9 left-1/2 z-40 -translate-x-1/2 whitespace-nowrap">
                  <div className="rounded-md border border-[#34343a] bg-[#141516] px-2.5 py-1 font-mono text-[10.5px] text-[#f7f8f8] shadow-lg">
                    {screen.label}
                  </div>
                  <div className="mx-auto h-2 w-2 -translate-y-1 rotate-45 border-r border-b border-[#34343a] bg-[#141516]" />
                </div>
              )}

              <div className="relative h-full w-full overflow-hidden rounded-[17px] sm:rounded-[21px]">
                <Image
                  src={screen.src}
                  alt={screen.label}
                  fill
                  sizes="180px"
                  priority={idx === 2}
                  className="object-cover object-top"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
