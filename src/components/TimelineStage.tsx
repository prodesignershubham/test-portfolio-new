"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useCallback, useEffect, useRef, useState } from "react";

interface CarouselProject {
  slug: string;
  title: string;
  industry: string;
  meta: string;
  image: string;
  accent: string;
}

const PROJECTS: CarouselProject[] = [
  {
    slug: "adchecker",
    title: "AdChecker",
    industry: "Legal-tech",
    meta: "AI Compliance Review · -80% Input · -70% Time · 4.6 Quality score",
    image: "/thumbnails/adchecker.jpg",
    accent: "#56b6c2",
  },
  {
    slug: "pupperazy",
    title: "Pupperazy",
    industry: "PetCare",
    meta: "On-Demand Grooming & Vet App · 60% repeat bookings",
    image: "/thumbnails/pupperazy.jpg",
    accent: "#e890ad",
  },
  {
    slug: "ai-legal-tech",
    title: "AI Legal-tech",
    industry: "LegalTech · AI",
    meta: "3 AI-powered MVP modules · Research & Drafting",
    image: "/thumbnails/ai-legal-tech.jpg",
    accent: "#9b87f5",
  },
  {
    slug: "realx",
    title: "RealX",
    industry: "PropTech · FinTech",
    meta: "Fractional Property · ₹19.8 Cr+ across two deals",
    image: "/thumbnails/realx.jpg",
    accent: "#34d399",
  },
];

const CARD_HEIGHT = 286;
const CARD_GAP = 16;
const CARD_STRIDE = CARD_HEIGHT + CARD_GAP; // 302px
const COUNT = PROJECTS.length;

function getProjectAt(step: number): CarouselProject {
  return PROJECTS[((step % COUNT) + COUNT) % COUNT];
}

export function TimelineStage() {
  // Unbounded monotonic integer — never resets, never hits an edge, never glitches
  const [activeStep, setActiveStep] = useState(0);
  const [dragPx, setDragPx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [hoverPos, setHoverPos] = useState<{ x: number; y: number } | null>(null);

  const dragStartYRef = useRef<number | null>(null);
  const movedRef = useRef(false);
  const lastStepAtRef = useRef(0);

  const stepBy = useCallback((dir: 1 | -1) => {
    setActiveStep((prev) => prev + dir);
  }, []);

  // Smooth one-card-per-scroll wheel / trackpad stepping
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (window.innerWidth < 960) return;

      const delta =
        Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) < 12) return;

      const now = Date.now();
      if (now - lastStepAtRef.current < 420) return;

      lastStepAtRef.current = now;
      stepBy(delta > 0 ? 1 : -1);
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [stepBy]);

  // Keyboard up/down navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        stepBy(1);
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        stepBy(-1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [stepBy]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartYRef.current = e.clientY;
    movedRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartYRef.current === null) return;
    const dy = e.clientY - dragStartYRef.current;
    if (!movedRef.current) {
      if (Math.abs(dy) <= 10) return;
      movedRef.current = true;
      setIsDragging(true);
      if (!e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.setPointerCapture(e.pointerId);
      }
    }
    setDragPx(dy);
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartYRef.current === null) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (movedRef.current) {
      const threshold = 48;
      if (dragPx <= -threshold) {
        stepBy(1);
      } else if (dragPx >= threshold) {
        stepBy(-1);
      }
    }
    dragStartYRef.current = null;
    setIsDragging(false);
    setDragPx(0);
  };

  const handleCardMouseMove = (
    e: React.MouseEvent<HTMLAnchorElement>,
    isActive: boolean
  ) => {
    if (!isActive || isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setHoverPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const handleCardClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (movedRef.current) {
      e.preventDefault();
    }
  };

  // Keep a 5-card virtual window centered around `activeStep`
  const visibleSteps = [
    activeStep - 2,
    activeStep - 1,
    activeStep,
    activeStep + 1,
    activeStep + 2,
  ];

  const trackOffsetY = -(activeStep * CARD_STRIDE) + dragPx;

  return (
    <section
      aria-label="Case study carousel"
      style={{ animationDelay: "280ms" }}
      className="home-reveal relative w-full px-6 pt-2 pb-10 select-none min-[960px]:col-span-3 min-[960px]:flex min-[960px]:h-dvh min-[960px]:items-center min-[960px]:justify-start min-[960px]:px-0 min-[960px]:pl-4 min-[960px]:py-0"
    >
      {/* MOBILE (< 960px): One card at a time anchored at top with faded peek card below */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        className={`relative mx-auto h-[390px] w-full max-w-[340px] overflow-hidden touch-pan-x min-[960px]:hidden ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {/* Bottom fade overlay ONLY (solid #08090a across bottom 22% to eliminate any edge line) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-1 z-30 h-[140px]"
          style={{
            background:
              "linear-gradient(to top, #08090a 0%, #08090a 22%, rgba(8,9,10,0.82) 56%, transparent 100%)",
          }}
        />

        <div
          style={{
            transform: `translate3d(0, ${-(activeStep * CARD_STRIDE) + dragPx}px, 0)`,
            transition: isDragging
              ? "none"
              : "transform 680ms cubic-bezier(0.22, 1, 0.36, 1)",
            backfaceVisibility: "hidden",
          }}
          className="relative w-full will-change-transform"
        >
          {visibleSteps.map((step) => {
            const project = getProjectAt(step);
            const isActive = step === activeStep;
            const distance = Math.abs(step - activeStep);
            const topPos = step * CARD_STRIDE;

            return (
              <Link
                key={`mobile-${step}`}
                href={`/projects/${project.slug}`}
                onClick={handleCardClick}
                aria-label={`Open ${project.title} case study`}
                style={{
                  position: "absolute",
                  top: `${topPos}px`,
                  height: `${CARD_HEIGHT}px`,
                  opacity: isActive ? 1 : step === activeStep + 1 ? 0.48 : 0,
                  transition: isDragging
                    ? "none"
                    : "opacity 560ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                className="group left-0 flex w-full flex-col overflow-hidden rounded-[18px] border border-white/[0.1] bg-[#141517] text-left shadow-[0_18px_42px_-18px_rgba(0,0,0,0.85)]"
              >
                <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#101113]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="340px"
                    priority={distance <= 1}
                    draggable={false}
                    className="pointer-events-none object-cover object-top"
                  />
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10"
                  style={{
                    background:
                      "linear-gradient(to top, #141517 0%, #141517 30%, rgba(20, 21, 23, 0.85) 44%, rgba(20, 21, 23, 0.15) 64%, transparent 100%)",
                  }}
                />

                {isActive && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3 right-3 z-20 inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-[#08090a]/75 text-[12px] text-[#f7f8f8] backdrop-blur-md"
                  >
                    ↗
                  </span>
                )}

                <div className="relative z-20 mt-auto shrink-0 px-4 pt-2 pb-4">
                  <div className="flex items-baseline gap-2">
                    <h2 className="text-[15px] leading-[1.25] font-semibold tracking-[-0.015em] text-[#f7f8f8]">
                      {project.title}
                    </h2>
                    <span
                      style={{ color: project.accent }}
                      className="text-[12px] font-medium"
                    >
                      {project.industry}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-[12.5px] leading-[1.4] text-[#8a8f98]">
                    {project.meta}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* DESKTOP (≥ 960px): Compact vertical infinite carousel with GPU-safe overlay fade gradients */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        className={`relative hidden h-[540px] w-full max-w-[304px] items-center justify-center overflow-hidden touch-pan-x min-[960px]:flex ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {/* Top fade overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[128px]"
          style={{
            background:
              "linear-gradient(to bottom, #08090a 0%, rgba(8,9,10,0.75) 45%, transparent 100%)",
          }}
        />

        {/* Bottom fade overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[128px]"
          style={{
            background:
              "linear-gradient(to top, #08090a 0%, rgba(8,9,10,0.75) 45%, transparent 100%)",
          }}
        />

        {/* Pure continuous sliding track — zero resets, zero clones, infinite smooth */}
        <div
          style={{
            transform: `translate3d(0, ${trackOffsetY}px, 0)`,
            transition: isDragging
              ? "none"
              : "transform 680ms cubic-bezier(0.22, 1, 0.36, 1)",
            backfaceVisibility: "hidden",
          }}
          className="relative flex w-full flex-col will-change-transform"
        >
          {visibleSteps.map((step) => {
            const project = getProjectAt(step);
            const isActive = step === activeStep;
            const distance = Math.abs(step - activeStep);
            const topPos = step * CARD_STRIDE - CARD_HEIGHT / 2;

            return (
              <Link
                key={step}
                href={`/projects/${project.slug}`}
                onClick={handleCardClick}
                onMouseMove={(e) => handleCardMouseMove(e, isActive)}
                onMouseLeave={() => setHoverPos(null)}
                aria-label={`Open ${project.title} case study`}
                style={{
                  position: "absolute",
                  top: `${topPos}px`,
                  height: `${CARD_HEIGHT}px`,
                  opacity: isActive ? 1 : distance === 1 ? 0.45 : 0.15,
                  transform: "translateZ(0)",
                  backfaceVisibility: "hidden",
                  boxShadow:
                    isActive && hoverPos
                      ? `0 18px 44px -16px ${project.accent}45, 0 0 0 1px ${project.accent}35`
                      : isActive
                        ? "0 18px 42px -18px rgba(0,0,0,0.85)"
                        : "none",
                  transition: isDragging
                    ? "none"
                    : "opacity 600ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 300ms ease, border-color 300ms ease",
                }}
                className={`group left-0 flex w-full flex-col overflow-hidden rounded-[18px] border bg-[#141517] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e6ad2] ${
                  isActive
                    ? "border-white/[0.1] hover:border-white/[0.2]"
                    : "border-white/[0.04]"
                }`}
              >
                {/* Cursor-following subtle radial spotlight (active card hover) */}
                {isActive && hoverPos && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
                    style={{
                      background: `radial-gradient(220px circle at ${hoverPos.x}% ${hoverPos.y}%, ${project.accent}22, transparent 70%)`,
                    }}
                  />
                )}

                {/* Single full-bleed background thumbnail — eliminates any seam line between image and footer */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#101113]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="320px"
                    priority={distance <= 1}
                    draggable={false}
                    className={`pointer-events-none object-cover object-top transition-transform duration-700 ease-out ${
                      isActive
                        ? "group-hover:scale-[1.05]"
                        : "opacity-65"
                    }`}
                  />
                </div>

                {/* Single continuous bottom fade into solid footer surface (zero horizontal seam) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10"
                  style={{
                    background:
                      "linear-gradient(to top, #141517 0%, #141517 30%, rgba(20, 21, 23, 0.85) 44%, rgba(20, 21, 23, 0.15) 64%, transparent 100%)",
                  }}
                />

                {/* Subtle corner arrow badge revealed on hover */}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3 right-3 z-20 inline-flex h-7 w-7 translate-y-0.5 -translate-x-0.5 items-center justify-center rounded-full border border-white/15 bg-[#08090a]/75 text-[12px] text-[#f7f8f8] opacity-0 backdrop-blur-md transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    ↗
                  </span>
                )}

                {/* Compact bottom-left footer floating cleanly above the continuous gradient */}
                <div className="relative z-20 mt-auto shrink-0 px-4 pt-2 pb-4">
                  <div
                    style={{
                      opacity: isActive ? 1 : 0.35,
                      transform: isActive
                        ? "translateY(0)"
                        : "translateY(5px)",
                      transition: isDragging
                        ? "none"
                        : "opacity 520ms cubic-bezier(0.22, 1, 0.36, 1) 120ms, transform 520ms cubic-bezier(0.22, 1, 0.36, 1) 120ms",
                    }}
                    className="flex items-baseline gap-2"
                  >
                    <h2 className="text-[14.5px] leading-[1.25] font-semibold tracking-[-0.015em] text-[#f7f8f8]">
                      {project.title}
                    </h2>
                    <span
                      style={{ color: project.accent }}
                      className="text-[12px] font-medium"
                    >
                      {project.industry}
                    </span>
                  </div>
                  <p
                    style={{
                      opacity: isActive ? 1 : 0.25,
                      transform: isActive
                        ? "translateY(0)"
                        : "translateY(6px)",
                      transition: isDragging
                        ? "none"
                        : "opacity 540ms cubic-bezier(0.22, 1, 0.36, 1) 200ms, transform 540ms cubic-bezier(0.22, 1, 0.36, 1) 200ms",
                    }}
                    className="mt-1 line-clamp-2 text-[12px] leading-[1.4] text-[#8a8f98]"
                  >
                    {project.meta}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
