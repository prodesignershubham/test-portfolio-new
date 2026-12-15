"use client";

import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import {
  TIMELINE_END_YEAR,
  TIMELINE_PROJECTS,
  TIMELINE_START_YEAR,
  TimelineProject,
} from "@/data/portfolio";
import { FolderCard } from "./FolderCard";

const MONTH_PX = 22;
const TOP_PAD = 230;
const TOTAL_YEARS = TIMELINE_START_YEAR - TIMELINE_END_YEAR; // 5 years = 60 months
const TOTAL_TICKS = TOTAL_YEARS * 12 + 5; // 2026..2021 plus trailing tail

export function getProjectY(project: TimelineProject): number {
  const yearOffset = TIMELINE_START_YEAR - project.year;
  return (yearOffset * 12 + project.month) * MONTH_PX;
}

interface TimelineStageProps {
  activeIndex: number;
  onChangeIndex: (index: number) => void;
  onOpenProject: (project: TimelineProject) => void;
}

export function TimelineStage({
  activeIndex,
  onChangeIndex,
  onOpenProject,
}: TimelineStageProps) {
  const projects = TIMELINE_PROJECTS;
  const activeProject = projects[activeIndex] ?? projects[0];

  const [viewportH, setViewportH] = useState(900);
  const compactStripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateH = () => setViewportH(window.innerHeight);
    updateH();
    window.addEventListener("resize", updateH);
    return () => window.removeEventListener("resize", updateH);
  }, []);

  // Scroll active compact folder gently into center view (also on resize)
  useEffect(() => {
    const scrollToActive = () => {
      const strip = compactStripRef.current;
      if (!strip) return;
      const item = strip.querySelector<HTMLElement>(
        `[data-compact-index="${activeIndex}"]`
      );
      if (!item) return;
      const targetLeft =
        item.offsetLeft - strip.clientWidth / 2 + item.clientWidth / 2;
      strip.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    };

    scrollToActive();
    window.addEventListener("resize", scrollToActive);
    return () => window.removeEventListener("resize", scrollToActive);
  }, [activeIndex]);

  // Desktop vertical synchronization math
  const progress =
    projects.length > 1 ? activeIndex / (projects.length - 1) : 0;
  const firstY = getProjectY(projects[0]);
  const topAnchor = TOP_PAD + firstY; // ~274px (aligned with bio header)
  const bottomAnchor = Math.max(topAnchor + 140, Math.min(viewportH - 220, 620));
  const targetScreenY = topAnchor + progress * (bottomAnchor - topAnchor);
  const activeProjectY = getProjectY(activeProject);
  const trackTranslateY = targetScreenY - (TOP_PAD + activeProjectY);

  return (
    <>
      {/* ================= DESKTOP (>= 960px): Column 5 (Timeline Ruler + Folders) ================= */}
      <section
        aria-label="Project timeline"
        style={{ animationDelay: "280ms" }}
        className="home-reveal relative hidden h-dvh w-[320px] overflow-hidden select-none min-[960px]:block"
      >
        {/* Top & bottom ambient edge masks into #08090a */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-28 bg-gradient-to-b from-[#08090a] via-[#08090a]/80 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-[#08090a] via-[#08090a]/80 to-transparent"
        />

        {/* Animated chronological track */}
        <div
          style={{
            transform: `translate3d(0, ${trackTranslateY}px, 0)`,
            paddingTop: `${TOP_PAD}px`,
            height: `${TOP_PAD + TOTAL_TICKS * MONTH_PX + 120}px`,
          }}
          className="relative w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
        >
          {/* Ruler ticks (left 212px) */}
          <div className="relative w-[212px]">
            {Array.from({ length: TOTAL_TICKS }, (_, tick) => {
              const yearOffset = Math.floor(tick / 12);
              const monthInYear = tick % 12;
              const year = TIMELINE_START_YEAR - yearOffset;
              const isYear = monthInYear === 0;
              const isMay = monthInYear === 4;
              const isSep = monthInYear === 8;
              const y = tick * MONTH_PX;

              if (year < TIMELINE_END_YEAR) return null;

              return (
                <div
                  key={tick}
                  style={{ top: `${y}px` }}
                  className="absolute left-0 flex w-full -translate-y-1/2 items-center"
                >
                  <span
                    className={`w-[40px] pr-2.5 text-right tabular-nums ${
                      isYear
                        ? "text-[13px] font-semibold text-[#f7f8f8]"
                        : isMay || isSep
                          ? "text-[12px] font-medium text-[#62666d]"
                          : "invisible text-[11px]"
                    }`}
                  >
                    {isYear ? year : isMay ? "May" : isSep ? "Sep" : ""}
                  </span>

                  <span
                    className={`block h-px ${
                      isYear
                        ? "w-[158px] bg-[#34343a]"
                        : isMay || isSep
                          ? "w-[104px] bg-[#23252a]"
                          : "w-[68px] bg-[#191a1b]"
                    }`}
                  />
                </div>
              );
            })}

            {/* Colored indicator lines & dots for each project (solid for case study, dashed for WIP) */}
            {projects.map((project, idx) => {
              const y = getProjectY(project);
              const isActive = idx === activeIndex;
              return (
                <div
                  key={`line-${project.id}`}
                  style={{ top: `${y}px` }}
                  className="pointer-events-none absolute left-[40px] right-0 flex -translate-y-1/2 items-center"
                >
                  {project.hasCaseStudy ? (
                    <div
                      style={{
                        backgroundColor: project.accent,
                        opacity: isActive ? 0.95 : 0.35,
                      }}
                      className="h-px w-full transition-opacity duration-300"
                    />
                  ) : (
                    <div
                      style={{
                        borderColor: project.accent,
                        opacity: isActive ? 0.75 : 0.28,
                      }}
                      className="h-0 w-full border-t border-dashed transition-opacity duration-300"
                    />
                  )}
                  <span
                    style={{
                      backgroundColor: project.hasCaseStudy
                        ? project.accent
                        : "transparent",
                      borderColor: project.accent,
                      opacity: isActive ? 1 : 0.45,
                      boxShadow:
                        isActive && project.hasCaseStudy
                          ? `0 0 10px ${project.accent}`
                          : "none",
                    }}
                    className={`h-[5px] w-[5px] shrink-0 rounded-full transition-all duration-300 ${
                      project.hasCaseStudy ? "" : "border"
                    }`}
                  />
                </div>
              );
            })}
          </div>

          {/* Interactive Mac-style Folders aligned to indicator lines */}
          {projects.map((project, idx) => {
            const y = getProjectY(project);
            const isActive = idx === activeIndex;
            return (
              <div
                key={project.id}
                data-desktop-project={idx}
                style={{ top: `${TOP_PAD + y - 42}px` }}
                className="absolute right-0 left-[224px] z-20 flex justify-center"
              >
                <FolderCard
                  project={project}
                  active={isActive}
                  onClick={() => {
                    onChangeIndex(idx);
                    onOpenProject(project);
                  }}
                />
              </div>
            );
          })}
        </div>
      </section>

      {/* Column 6 spacer on desktop */}
      <div className="hidden min-[960px]:block" aria-hidden="true" />

      {/* ================= DESKTOP (>= 960px): Column 7 (Creative Thumbnail Preview) ================= */}
      <aside
        aria-label="Active project preview"
        style={{ animationDelay: "420ms" }}
        className="home-reveal relative hidden h-dvh select-none min-[960px]:block"
      >
        <div
          style={{ top: `${targetScreenY}px` }}
          className="absolute left-0 flex w-[272px] -translate-y-1/2 flex-col transition-[top] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        >
          {/* Project Thumbnail Preview Card */}
          <button
            type="button"
            onClick={() => onOpenProject(activeProject)}
            aria-label={`Open ${activeProject.title}`}
            style={{
              boxShadow: activeProject.hasCaseStudy
                ? `0 24px 60px -14px ${activeProject.folderGlow}, 0 18px 40px rgba(0,0,0,0.75), inset 0 1px 0 rgba(255,255,255,0.08)`
                : "0 20px 48px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.05)",
            }}
            className={`group w-full cursor-pointer overflow-hidden rounded-[16px] bg-[#0f1011] p-2 text-left transition-all duration-300 hover:-translate-y-1 ${
              activeProject.hasCaseStudy
                ? "border border-[#2b2d35] hover:border-[#454854]"
                : "border border-dashed border-[#34343a] hover:border-[#4b4e5a]"
            }`}
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[10px] bg-[#121317]">
              {activeProject.hasCaseStudy && activeProject.id === "pupperazy" ? (
                /* Creative 3-screen mini product display for Pupperazy */
                <div className="relative flex h-full w-full items-center justify-center gap-2 overflow-hidden bg-[#0c0d10] px-4 pt-3">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(circle at 50% 55%, rgba(242, 153, 74, 0.22), transparent 70%)",
                    }}
                  />
                  <div className="relative h-[82%] w-[30%] translate-y-2 -rotate-3 overflow-hidden rounded-md border border-white/15 bg-white shadow-lg transition-transform duration-300 group-hover:-translate-y-0.5">
                    <Image
                      src="/projects/pupperazy/screens/banner-medical.png"
                      alt="Pupperazy Medical History"
                      fill
                      sizes="80px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="relative z-10 h-[92%] w-[34%] overflow-hidden rounded-md border border-white/25 bg-white shadow-xl transition-transform duration-300 group-hover:scale-[1.05]">
                    <Image
                      src="/projects/pupperazy/screens/banner-home.png"
                      alt="Pupperazy Home"
                      fill
                      sizes="90px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="relative h-[82%] w-[30%] translate-y-2 rotate-3 overflow-hidden rounded-md border border-white/15 bg-white shadow-lg transition-transform duration-300 group-hover:-translate-y-0.5">
                    <Image
                      src="/projects/pupperazy/screens/banner-points.png"
                      alt="Pupperazy PetPoints"
                      fill
                      sizes="80px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              ) : activeProject.hasCaseStudy && activeProject.thumbImage ? (
                <>
                  <Image
                    key={activeProject.thumbImage}
                    src={activeProject.thumbImage}
                    alt={activeProject.title}
                    fill
                    sizes="272px"
                    className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                  />
                </>
              ) : (
                <div
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
                    backgroundSize: "16px 16px",
                  }}
                  className="flex h-full w-full flex-col justify-between p-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#34343a] bg-[#08090a]/85 px-2 py-0.5 font-mono text-[9.5px] text-[#d0d6e0]">
                      <span
                        style={{ backgroundColor: activeProject.accent }}
                        className="h-1.5 w-1.5 animate-pulse rounded-full"
                      />
                      Writing case study
                    </span>
                    <span className="font-mono text-[9.5px] text-[#62666d]">
                      WIP
                    </span>
                  </div>

                  {/* Drafting wireframe skeleton */}
                  <div className="space-y-1.5">
                    <div className="h-2 w-4/5 rounded border border-dashed border-[#34343a] bg-[#191a1e]/70" />
                    <div className="h-2 w-3/5 rounded border border-dashed border-[#2b2d35] bg-[#191a1e]/50" />
                  </div>

                  <div className="grid grid-cols-3 gap-1.5">
                    <div
                      style={{ borderColor: `${activeProject.accent}55` }}
                      className="h-5 rounded border border-dashed bg-[#191a1e]/60"
                    />
                    <div className="h-5 rounded border border-dashed border-[#2b2d35] bg-[#191a1e]/40" />
                    <div className="h-5 rounded border border-dashed border-[#2b2d35] bg-[#191a1e]/40" />
                  </div>
                </div>
              )}

              {/* Subtle bottom vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/60 to-transparent"
              />
            </div>

            {/* Clean Title + Explore CTA + 1-line truncated description */}
            <div className="mt-2.5 flex flex-col gap-0.5 px-1 pb-0.5">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-[13px] font-semibold tracking-[-0.01em] text-[#f7f8f8]">
                  {activeProject.title}
                </span>
                <span className="shrink-0 font-mono text-[10.5px] text-[#8a8f98] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#f7f8f8]">
                  {activeProject.hasCaseStudy ? "Explore →" : "WIP"}
                </span>
              </div>
              <p className="truncate text-[11.5px] font-medium whitespace-nowrap text-[#8a8f98]">
                {activeProject.subtitle}
              </p>
            </div>
          </button>
        </div>
      </aside>

      {/* ================= COMPACT (< 960px): Horizontal Scrubbable Timeline ================= */}
      <section
        aria-label="Compact project timeline"
        style={{ animationDelay: "280ms" }}
        className="home-reveal mt-2 flex flex-col items-center px-4 min-[960px]:hidden"
      >
        {/* Active Case Study Pill + vertical stem above strip */}
        <div className="mb-3 flex flex-col items-center">
          <button
            type="button"
            onClick={() => onOpenProject(activeProject)}
            className="linear-pill inline-flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-medium text-[#f7f8f8]"
          >
            <span
              style={{
                backgroundColor: activeProject.accent,
                boxShadow: `0 0 8px ${activeProject.accent}`,
              }}
              className="h-2 w-2 rounded-full"
            />
            <span>{activeProject.shortTitle} Case Study ↗</span>
          </button>
          <div className="flex flex-col items-center">
            <span className="h-4 w-px bg-[#23252a]" />
            <span
              style={{ backgroundColor: activeProject.accent }}
              className="h-1.5 w-1.5 rounded-full"
            />
          </div>
        </div>

        {/* Horizontal Folder Strip (centered padding so active folder aligns under the stem) */}
        <div
          ref={compactStripRef}
          onScroll={() => {
            const strip = compactStripRef.current;
            if (!strip) return;
            const stripCenter = strip.scrollLeft + strip.clientWidth / 2;
            const items = strip.querySelectorAll<HTMLElement>("[data-compact-index]");
            let closestIdx = activeIndex;
            let minDist = Infinity;
            items.forEach((item) => {
              const itemCenter = item.offsetLeft + item.offsetWidth / 2;
              const dist = Math.abs(itemCenter - stripCenter);
              if (dist < minDist) {
                minDist = dist;
                const parsed = Number(item.dataset.compactIndex);
                if (!Number.isNaN(parsed)) closestIdx = parsed;
              }
            });
            if (closestIdx !== activeIndex) {
              onChangeIndex(closestIdx);
            }
          }}
          className="no-scrollbar flex w-full snap-x snap-mandatory gap-5 overflow-x-auto px-[calc(50%-52px)] pt-3 pb-2"
        >
          {projects.map((project, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={project.id}
                data-compact-index={idx}
                className="flex shrink-0 snap-center flex-col items-center"
              >
                <FolderCard
                  project={project}
                  active={isActive}
                  compact
                  onClick={() => {
                    onChangeIndex(idx);
                    onOpenProject(project);
                  }}
                />
                {/* Vertical tick & year label under each compact folder */}
                <div className="mt-3 flex flex-col items-center">
                  <span
                    style={{
                      backgroundColor: isActive ? project.accent : "#34343a",
                    }}
                    className="h-4 w-px transition-colors"
                  />
                  <span className="mt-1.5 font-mono text-[11px] text-[#62666d] tabular-nums">
                    {project.dateLabel}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
