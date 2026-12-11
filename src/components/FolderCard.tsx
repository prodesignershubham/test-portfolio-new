"use client";

import Image from "next/image";
import React from "react";
import { FolderSheetVariant, TimelineProject } from "@/data/portfolio";

interface FolderCardProps {
  project: TimelineProject;
  active: boolean;
  compact?: boolean;
  onClick: () => void;
}

function FolderMiniSheets({
  variant,
  accent,
  thumbImage,
}: {
  variant: FolderSheetVariant;
  accent: string;
  thumbImage?: string;
}) {
  if (variant === "adchecker" && thumbImage) {
    return (
      <>
        <div className="folder-sheet-1 absolute top-2 left-2.5 h-10 w-12 -rotate-3 overflow-hidden rounded-[6px] border border-[#34343a] bg-[#141516] shadow-md">
          <Image
            src="/projects/adchecker/findings.webp"
            alt=""
            fill
            sizes="48px"
            className="object-cover opacity-85"
          />
        </div>
        <div className="folder-sheet-2 absolute top-1 left-4 h-11 w-14 overflow-hidden rounded-[6px] border border-white/15 bg-[#191a1b] shadow-lg">
          <Image
            src={thumbImage}
            alt=""
            fill
            sizes="56px"
            className="object-cover"
          />
        </div>
        <div className="folder-sheet-3 absolute top-2.5 right-2 h-9 w-11 rotate-6 overflow-hidden rounded-[6px] border border-[#34343a] bg-[#141516] shadow-md">
          <div className="flex h-full flex-col justify-between p-1.5">
            <div className="h-1 w-5 rounded-full bg-[#4cb782]" />
            <div className="space-y-1">
              <div className="h-1 w-full rounded-full bg-[#2b2d35]" />
              <div className="h-1 w-4/5 rounded-full bg-[#23252a]" />
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {/* Left sheet */}
      <div className="folder-sheet-1 absolute top-2 left-2.5 h-10 w-12 -rotate-3 overflow-hidden rounded-[6px] border border-white/10 bg-[#141516] p-1.5 shadow-md">
        <div className="flex items-center gap-1">
          <span
            style={{ backgroundColor: accent }}
            className="h-1.5 w-1.5 rounded-full opacity-90"
          />
          <span className="h-1 w-6 rounded-full bg-[#2d3039]" />
        </div>
        <div className="mt-2 space-y-1">
          <div className="h-1 w-full rounded-full bg-[#23252a]" />
          <div className="h-1 w-3/4 rounded-full bg-[#1d1f24]" />
        </div>
      </div>

      {/* Center hero sheet */}
      <div className="folder-sheet-2 absolute top-1 left-1/2 h-11 w-14 -translate-x-1/2 overflow-hidden rounded-[6px] border border-white/15 bg-[#191a1e] p-1.5 shadow-lg">
        {variant === "design-system" ? (
          <div className="grid h-full grid-cols-3 gap-1">
            <div style={{ backgroundColor: accent }} className="rounded-[3px] opacity-80" />
            <div className="rounded-[3px] bg-[#2a2d38]" />
            <div className="rounded-[3px] bg-[#5e6ad2]/70" />
            <div className="col-span-2 rounded-[3px] bg-[#23252a]" />
            <div className="rounded-[3px] bg-[#4cb782]/60" />
          </div>
        ) : variant === "realx" || variant === "ops-ledger" ? (
          <div className="flex h-full flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="h-1.5 w-6 rounded-full bg-[#d0d6e0]/70" />
              <div
                style={{ backgroundColor: accent }}
                className="h-1.5 w-3 rounded-full"
              />
            </div>
            <div className="flex items-end gap-1 pt-1">
              <div className="h-2.5 w-2 rounded-t-[2px] bg-[#2a2d36]" />
              <div className="h-4 w-2 rounded-t-[2px] bg-[#343844]" />
              <div
                style={{ backgroundColor: accent }}
                className="h-5 w-2 rounded-t-[2px] opacity-85"
              />
              <div className="h-3.5 w-2 rounded-t-[2px] bg-[#2a2d36]" />
            </div>
          </div>
        ) : (
          <div className="flex h-full flex-col justify-between">
            <div
              style={{ backgroundColor: accent }}
              className="h-1.5 w-7 rounded-full opacity-85"
            />
            <div className="space-y-1">
              <div className="h-1.5 w-full rounded-[2px] bg-[#2b2e37]" />
              <div className="h-1.5 w-4/5 rounded-[2px] bg-[#23252a]" />
            </div>
            <div className="flex gap-1">
              <div className="h-2 w-4 rounded-[2px] bg-[#23252a]" />
              <div
                style={{ backgroundColor: accent }}
                className="h-2 w-4 rounded-[2px] opacity-65"
              />
            </div>
          </div>
        )}
      </div>

      {/* Right sheet */}
      <div className="folder-sheet-3 absolute top-2.5 right-2 h-9 w-11 rotate-6 overflow-hidden rounded-[6px] border border-white/10 bg-[#141516] p-1.5 shadow-md">
        <div className="h-1.5 w-5 rounded-full bg-[#343640]" />
        <div className="mt-1.5 h-3.5 w-full rounded-[3px] bg-[#1e2026]" />
      </div>
    </>
  );
}

export function FolderCard({
  project,
  active,
  compact = false,
  onClick,
}: FolderCardProps) {
  const widthClass = compact ? "w-[104px]" : "w-[88px]";
  const boxClass = compact ? "h-[84px] w-[104px]" : "h-[72px] w-[88px]";
  const isWip = !project.hasCaseStudy;

  return (
    <button
      type="button"
      onClick={onClick}
      data-active={active ? "true" : "false"}
      aria-label={`${project.title} — ${
        isWip ? "Case study in progress" : project.subtitle
      }`}
      className={`folder-card group flex shrink-0 cursor-pointer flex-col items-center text-center focus:outline-none ${widthClass}`}
    >
      {/* macOS-style Folder Shell */}
      <div className={`relative ${boxClass} ${isWip ? "opacity-80" : ""}`}>
        {/* Backplate + top-left folder tab */}
        <div
          style={{ background: isWip ? "#141518" : project.folderTop }}
          className={`absolute inset-x-0 top-1.5 bottom-0 rounded-[13px] border shadow-[0_12px_24px_-8px_rgba(0,0,0,0.8)] ${
            isWip
              ? "border-dashed border-[#34343a]"
              : "border-white/[0.1]"
          }`}
        >
          <div
            style={{ background: isWip ? "#141518" : project.folderTop }}
            className={`absolute -top-[7px] left-0 h-[10px] w-[36px] rounded-tl-[8px] rounded-tr-[7px] border-t border-l ${
              isWip ? "border-dashed border-[#34343a]" : "border-white/[0.12]"
            }`}
          />
        </div>

        {/* Fanned Mini UI Preview Sheets */}
        <div className="pointer-events-none absolute inset-x-0 top-0 bottom-2 overflow-visible">
          <FolderMiniSheets
            variant={project.sheetVariant}
            accent={project.accent}
            thumbImage={project.thumbImage}
          />
        </div>

        {/* Translucent Front Flap (full color for Case Studies, blueprint hatch for WIP) */}
        <div
          style={{
            background: isWip
              ? "repeating-linear-gradient(-45deg, #16181d, #16181d 6px, #1c1e25 6px, #1c1e25 7px)"
              : project.folderFront,
            boxShadow: active
              ? isWip
                ? "inset 0 1px 0 rgba(255,255,255,0.12), 0 12px 24px -10px rgba(0,0,0,0.8)"
                : `inset 0 1px 0 rgba(255,255,255,0.34), 0 14px 28px -10px ${project.folderGlow}`
              : "inset 0 1px 0 rgba(255,255,255,0.2), 0 8px 18px -8px rgba(0,0,0,0.7)",
          }}
          className={`folder-flap absolute inset-x-0 top-[21px] bottom-0 origin-bottom rounded-[13px] border ${
            isWip ? "border-dashed border-[#454854]" : "border-white/[0.16]"
          }`}
        >
          {/* Subtle Linear hairline shimmer on top lip */}
          <div className="pointer-events-none absolute inset-x-2 top-[2px] h-px rounded-full bg-white/20" />

          {/* Center badge: WIP blueprint pill vs debossed folder emblem */}
          {isWip ? (
            <div className="pointer-events-none flex h-full items-center justify-center">
              <span className="inline-flex items-center gap-1 rounded-full border border-[#34343a] bg-[#08090a]/80 px-2 py-0.5 font-mono text-[8.5px] tracking-wider text-[#8a8f98] uppercase">
                <span
                  style={{ backgroundColor: project.accent }}
                  className="h-1.5 w-1.5 rounded-full opacity-80"
                />
                WIP
              </span>
            </div>
          ) : (
            <div className="pointer-events-none flex h-full items-center justify-center opacity-20">
              <div className="h-2.5 w-6 rounded-full bg-black/45" />
            </div>
          )}
        </div>
      </div>

      {/* Folder Name + subtle WIP indicator */}
      <span
        className={`mt-2 max-w-full truncate text-[12.5px] leading-[16px] font-medium tracking-[-0.01em] transition-colors duration-200 ${
          active
            ? "text-[#f7f8f8]"
            : isWip
              ? "text-[#62666d] group-hover:text-[#8a8f98]"
              : "text-[#8a8f98] group-hover:text-[#d0d6e0]"
        }`}
      >
        {project.shortTitle}
      </span>
      {isWip && (
        <span className="mt-0.5 font-mono text-[9.5px] text-[#62666d]">
          building…
        </span>
      )}
    </button>
  );
}
