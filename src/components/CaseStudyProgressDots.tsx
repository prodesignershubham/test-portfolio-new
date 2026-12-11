"use client";

import React, { useEffect, useState } from "react";

export interface ProgressSection {
  id: string;
  label: string;
}

const DEFAULT_SECTIONS: ProgressSection[] = [
  { id: "overview", label: "Overview" },
  { id: "context", label: "Context" },
  { id: "problem", label: "Problem" },
  { id: "solution", label: "Solution" },
  { id: "outcome", label: "Outcome" },
];

export function CaseStudyProgressDots({
  accent,
  sections = DEFAULT_SECTIONS,
}: {
  accent: string;
  sections?: ProgressSection[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const updateActive = () => {
      const triggerY = window.innerHeight * 0.35;
      let current = 0;

      sections.forEach((sec, idx) => {
        const el = document.getElementById(sec.id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = idx;
        }
      });

      // Mark final dot active when scrolled near bottom
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80
      ) {
        current = sections.length - 1;
      }

      setActiveIndex(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [sections]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav
      aria-label="Case study reading progress"
      className="fixed top-1/2 left-6 z-30 hidden -translate-y-1/2 flex-col items-start gap-3.5 min-[1140px]:flex xl:left-10"
    >
      {sections.map((sec, idx) => {
        const isCompleted = idx < activeIndex;
        const isActive = idx === activeIndex;

        return (
          <button
            key={sec.id}
            type="button"
            onClick={() => scrollTo(sec.id)}
            aria-label={`Jump to ${sec.label}`}
            aria-current={isActive ? "step" : undefined}
            className="group flex cursor-pointer items-center gap-2.5 py-0.5 focus:outline-none"
          >
            <span
              style={{
                backgroundColor: isActive
                  ? accent
                  : isCompleted
                    ? "#8a8f98"
                    : "#2b2d35",
                boxShadow: isActive ? `0 0 10px ${accent}` : "none",
              }}
              className={`block rounded-full transition-all duration-300 ${
                isActive
                  ? "h-2 w-2 scale-110"
                  : "h-1.5 w-1.5 group-hover:scale-125 group-hover:bg-[#d0d6e0]"
              }`}
            />
            <span
              className={`font-mono text-[11px] transition-all duration-200 ${
                isActive
                  ? "translate-x-0 text-[#f7f8f8] opacity-100"
                  : "pointer-events-none -translate-x-1 text-[#62666d] opacity-0 group-hover:translate-x-0 group-hover:text-[#d0d6e0] group-hover:opacity-100"
              }`}
            >
              {sec.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
