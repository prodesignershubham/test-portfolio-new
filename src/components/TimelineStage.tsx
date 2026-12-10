"use client";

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
  const [dragging, setDragging] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);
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
  const bottomAnchor = Math.max(topAnchor + 140, Math.min(viewportH - 180, 680));
  const targetScreenY = topAnchor + progress * (bottomAnchor - topAnchor);
  const activeProjectY = getProjectY(activeProject);
  const trackTranslateY = targetScreenY - (TOP_PAD + activeProjectY);

  const handleSliderPointer = (clientX: number) => {
    const track = sliderRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const nearest = Math.round(ratio * (projects.length - 1));
    if (nearest !== activeIndex) {
      onChangeIndex(nearest);
    }
  };

  return (
    <>
      {/* ================= DESKTOP (>= 960px): Column 5 (Timeline Ruler + Folders) ================= */}
      <section
        aria-label="Project timeline"
        className="relative hidden h-dvh w-[320px] overflow-hidden select-none min-[960px]:block"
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

            {/* Colored indicator lines & dots for each project */}
            {projects.map((project, idx) => {
              const y = getProjectY(project);
              const isActive = idx === activeIndex;
              return (
                <div
                  key={`line-${project.id}`}
                  style={{ top: `${y}px` }}
                  className="pointer-events-none absolute left-[40px] right-0 flex -translate-y-1/2 items-center"
                >
                  <div
                    style={{
                      backgroundColor: project.accent,
                      opacity: isActive ? 0.95 : 0.35,
                    }}
                    className="h-px w-full transition-opacity duration-300"
                  />
                  <span
                    style={{
                      backgroundColor: project.accent,
                      opacity: isActive ? 1 : 0.45,
                      boxShadow: isActive
                        ? `0 0 10px ${project.accent}`
                        : "none",
                    }}
                    className="h-[5px] w-[5px] shrink-0 rounded-full transition-all duration-300"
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
                style={{ top: `${TOP_PAD + y - 42}px` }}
                className="absolute right-0 left-[224px] z-10 flex justify-center"
              >
                <FolderCard
                  project={project}
                  active={isActive}
                  onClick={() => {
                    if (isActive) {
                      onOpenProject(project);
                    } else {
                      onChangeIndex(idx);
                    }
                  }}
                />
              </div>
            );
          })}
        </div>
      </section>

      {/* Column 6 spacer on desktop */}
      <div className="hidden min-[960px]:block" aria-hidden="true" />

      {/* ================= DESKTOP (>= 960px): Column 7 (Case Study Pill + Scrubber) ================= */}
      <aside
        aria-label="Project scrubber"
        className="relative hidden h-dvh select-none min-[960px]:block"
      >
        <div
          style={{ top: `${targetScreenY}px` }}
          className="absolute left-0 flex w-[236px] -translate-y-1/2 flex-col items-center transition-[top] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        >
          {/* Active Case Study CTA Pill */}
          <button
            type="button"
            onClick={() => onOpenProject(activeProject)}
            className="linear-pill group inline-flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-medium text-[#f7f8f8]"
          >
            <span
              style={{
                backgroundColor: activeProject.accent,
                boxShadow: `0 0 9px ${activeProject.accent}`,
              }}
              className="h-2 w-2 shrink-0 rounded-full transition-transform duration-200 group-hover:scale-110"
            />
            <span className="whitespace-nowrap">
              {activeProject.shortTitle} Case Study
            </span>
            <span className="text-[#8a8f98] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#f7f8f8]">
              ↗
            </span>
          </button>

          {/* Horizontal Range Slider Track */}
          <div className="mt-3.5 w-full px-1">
            <div
              ref={sliderRef}
              role="slider"
              aria-label="Project timeline scrubber"
              aria-valuemin={0}
              aria-valuemax={projects.length - 1}
              aria-valuenow={activeIndex}
              aria-valuetext={`${activeProject.title} (${activeProject.dateLabel})`}
              tabIndex={0}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                setDragging(true);
                handleSliderPointer(e.clientX);
              }}
              onPointerMove={(e) => {
                if (e.buttons === 1) {
                  handleSliderPointer(e.clientX);
                }
              }}
              onPointerUp={() => setDragging(false)}
              onPointerCancel={() => setDragging(false)}
              className="relative flex h-6 w-full cursor-pointer items-center focus:outline-none"
            >
              {/* End ticks & hairline rail */}
              <div className="relative h-px w-full bg-[#23252a]">
                <span className="absolute top-1/2 left-0 h-2 w-px -translate-y-1/2 bg-[#34343a]" />
                <span className="absolute top-1/2 right-0 h-2 w-px -translate-y-1/2 bg-[#34343a]" />
              </div>

              {/* Tactile Linear Pill Thumb */}
              <div
                style={{
                  left: `calc(${progress * 100}% - ${progress * 44}px)`,
                  borderColor: dragging
                    ? activeProject.accent
                    : "rgba(255, 255, 255, 0.16)",
                  boxShadow: dragging
                    ? `0 0 12px ${activeProject.folderGlow}, inset 0 1px 0 rgba(255,255,255,0.14)`
                    : "0 2px 8px rgba(0,0,0,0.65), inset 0 1px 0 rgba(255,255,255,0.1)",
                }}
                className={`pointer-events-none absolute top-1/2 h-[13px] w-[44px] -translate-y-1/2 rounded-full border bg-[#16181d] transition-[left,border-color,transform] duration-200 ease-out ${
                  dragging ? "scale-[0.97]" : ""
                }`}
              />
            </div>
          </div>

          {/* Subtle metadata caption under the scrubber */}
          <div className="mt-1.5 flex items-center gap-2 font-mono text-[11px] text-[#62666d]">
            <span>{activeProject.dateLabel}</span>
            <span>·</span>
            <span>{activeProject.domain}</span>
          </div>
        </div>
      </aside>

      {/* ================= COMPACT (< 960px): Horizontal Scrubbable Timeline ================= */}
      <section
        aria-label="Compact project timeline"
        className="mt-2 flex flex-col items-center px-4 min-[960px]:hidden"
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
                    if (isActive) {
                      onOpenProject(project);
                    } else {
                      onChangeIndex(idx);
                    }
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
