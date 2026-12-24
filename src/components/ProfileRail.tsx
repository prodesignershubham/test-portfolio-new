"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { PROFILE } from "@/data/portfolio";
import {
  ClaudeBadgeIcon,
  CraftBenchIcon,
  DownloadIcon,
  FigmaBadgeIcon,
  LinkedInInlineIcon,
  LovableBadgeIcon,
  MailInlineIcon,
} from "./BrandIcons";

interface ProfileRailProps {
  onUpcomingNav: (label: string) => void;
}

export function ProfileRail({ onUpcomingNav }: ProfileRailProps) {
  const [industriesOpen, setIndustriesOpen] = useState(false);
  return (
    <aside className="flex flex-col justify-center px-6 pt-8 pb-6 min-[960px]:h-dvh min-[960px]:px-0 min-[960px]:py-12">
      {/* Vertically centered Bio Stack */}
      <div className="flex flex-col">
        {/* Header: stacked on desktop, inline avatar + name on compact */}
        <div
          style={{ animationDelay: "60ms" }}
          className="home-reveal flex items-center gap-4 min-[960px]:flex-col min-[960px]:items-start min-[960px]:gap-5"
        >
          <div className="group relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-[#23252a] bg-[#141516] ring-1 ring-white/[0.04]">
            <Image
              src={PROFILE.avatar}
              alt={PROFILE.name}
              fill
              sizes="64px"
              priority
              className="object-cover object-top grayscale contrast-[1.08] transition-all duration-300 group-hover:scale-105 group-hover:grayscale-0"
            />
          </div>

          <div>
            <p className="text-[20px] leading-[1.25] font-semibold tracking-[-0.025em] text-[#62666d] min-[960px]:text-[26px]">
              {PROFILE.greeting}{" "}
              <span className="inline-block -translate-y-[2px] text-[18px] min-[960px]:text-[22px]">
                👋
              </span>
            </p>
            <h1 className="text-[22px] leading-[1.2] font-semibold tracking-[-0.025em] text-[#f7f8f8] min-[960px]:text-[28px]">
              {PROFILE.name}
            </h1>
          </div>
        </div>

        {/* Editorial Bio */}
        <div className="mt-5 space-y-4 text-[14.5px] leading-[24px] font-medium text-[#8a8f98] min-[960px]:mt-6 min-[960px]:text-[15.5px] min-[960px]:leading-[27px]">
          <p style={{ animationDelay: "140ms" }} className="home-reveal text-[#d0d6e0]">
            A <span className="text-[#f7f8f8]">Product Designer</span> from{" "}
            <span className="text-[#f7f8f8]">Mumbai</span>
            <br className="hidden min-[960px]:inline" />{" "}
            with a habit of asking{" "}
            <span className="relative inline-block text-[#f7f8f8]">
              “why?”
              <svg
                aria-hidden="true"
                viewBox="0 0 64 12"
                fill="none"
                className="pointer-events-none absolute -bottom-1 left-0 h-[7px] w-full text-[#f2c94c]"
              >
                <path
                  d="M2 8.5C18 3.5 42 2.5 62 7.5"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </p>

          <p style={{ animationDelay: "220ms" }} className="home-reveal">
            <span className="text-[#d0d6e0]">Five years</span> into design, I
            still get excited about{" "}
            <span className="text-[#d0d6e0]">good conversations</span>{" "}
            <svg
              aria-hidden="true"
              viewBox="0 0 20 18"
              fill="none"
              className="inline-block h-[15px] w-[17px] -translate-y-[1px] align-middle text-[#5e6ad2]"
            >
              <path
                d="M10 1.5C5.03 1.5 1 4.86 1 9c0 1.76.73 3.38 1.95 4.66L1.8 16.8l3.52-1.18C6.72 16.18 8.32 16.5 10 16.5c4.97 0 9-3.36 9-7.5s-4.03-7.5-9-7.5Z"
                fill="currentColor"
                fillOpacity="0.22"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              <circle cx="6.5" cy="9" r="1" fill="currentColor" />
              <circle cx="10" cy="9" r="1" fill="currentColor" />
              <circle cx="13.5" cy="9" r="1" fill="currentColor" />
            </svg>
            , learning something new, untangling complicated problems{" "}
            <svg
              aria-hidden="true"
              viewBox="0 0 28 16"
              fill="none"
              className="inline-block h-[14px] w-[24px] -translate-y-[1px] align-middle text-[#a78bfa]"
            >
              <path
                d="M2 10c3-6 8-7 10-2s-4 6-5 2 6-8 11-4c3 2.5 4 5 8 3"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>{" "}
            and making things work beautifully.
          </p>

          <p style={{ animationDelay: "300ms" }} className="home-reveal">
            I’ve shipped <span className="text-[#d0d6e0]">0–1 products</span>{" "}
            end to end — from early discovery to launch across{" "}
            <span
              className="group relative inline-block whitespace-nowrap"
              onClick={() => setIndustriesOpen((prev) => !prev)}
            >
              <span className="inline-flex cursor-help items-center gap-1 rounded-md border border-[#5e6ad2]/40 bg-[#5e6ad2]/10 px-1.5 py-0.5 text-[13.5px] leading-[1.3] text-[#d6daff] transition-all duration-200 group-hover:border-[#8b95ff]/80 group-hover:bg-[#5e6ad2]/22 group-hover:text-white">
                <span>6 industries</span>
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#8b95ff]" />
              </span>
              <span
                role="tooltip"
                className={`pointer-events-none absolute bottom-full right-0 z-50 mb-2.5 w-max rounded-xl border border-[#2a2d34] bg-[#131417]/95 p-2 shadow-[0_12px_32px_rgba(0,0,0,0.65)] ring-1 ring-white/[0.05] backdrop-blur-md transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 ${
                  industriesOpen
                    ? "translate-y-0 opacity-100"
                    : "translate-y-1 opacity-0"
                }`}
              >
                <span className="grid grid-cols-3 gap-1.5 text-[11px] font-medium text-[#d0d6e0]">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-white/[0.04] px-2 py-1">
                    <span aria-hidden="true">⚖️</span>
                    LegalTech
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-white/[0.04] px-2 py-1">
                    <span aria-hidden="true">💳</span>
                    FinTech
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-white/[0.04] px-2 py-1">
                    <span aria-hidden="true">🏢</span>
                    PropTech
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-white/[0.04] px-2 py-1">
                    <span aria-hidden="true">🐾</span>
                    PetCare
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-white/[0.04] px-2 py-1">
                    <span aria-hidden="true">🎬</span>
                    Media
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-white/[0.04] px-2 py-1">
                    <span aria-hidden="true">🎮</span>
                    Games
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 right-6 h-2 w-2 rotate-45 border-r border-b border-[#2a2d34] bg-[#131417]"
                />
              </span>
            </span>
            .
          </p>

          <p style={{ animationDelay: "380ms" }} className="home-reveal">
            My latest rabbit holes?{" "}
            <span className="text-[#d0d6e0]">AI</span>,{" "}
            <span className="text-[#d0d6e0]">creative coding</span> and building
            things <span className="text-[#d0d6e0]">beyond the canvas</span>.{" "}
            <span className="inline-block align-middle">🐰</span>
          </p>

          <div
            style={{ animationDelay: "460ms" }}
            className="home-reveal flex flex-wrap items-center gap-x-2.5 gap-y-1.5 pt-1 text-[13px] text-[#8a8f98]"
          >
            <span className="inline-flex items-center gap-1.5 text-[#d0d6e0]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4cb782] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4cb782]" />
              </span>
              <span>Open to opportunities</span>
            </span>
            <span className="text-[#34343a] min-[960px]:hidden">·</span>
            <a
              href="/Shubham_Redkar_Product_Designer.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-baseline gap-1 text-[#d0d6e0] underline decoration-[#34343a] underline-offset-4 transition-colors hover:text-[#f7f8f8] hover:decoration-[#5e6ad2] min-[960px]:hidden"
            >
              <DownloadIcon className="h-[13px] w-[13px] translate-y-[2px] text-[#8a8f98]" />
              <span>Resume</span>
            </a>
            <span className="hidden text-[#34343a] min-[960px]:inline">·</span>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-baseline gap-1.5 text-[#d0d6e0] underline decoration-[#34343a] underline-offset-4 transition-colors hover:text-[#f7f8f8] hover:decoration-[#5e6ad2] min-[960px]:inline-flex"
            >
              <LinkedInInlineIcon className="h-[13.5px] w-[13.5px] translate-y-[2px] text-[#8a8f98]" />
              <span>LinkedIn</span>
            </a>
            <span className="hidden text-[#34343a] min-[960px]:inline">·</span>
            <a
              href={`mailto:${PROFILE.email}`}
              className="hidden items-baseline gap-1.5 text-[#d0d6e0] underline decoration-[#34343a] underline-offset-4 transition-colors hover:text-[#f7f8f8] hover:decoration-[#5e6ad2] min-[960px]:inline-flex"
            >
              <MailInlineIcon className="h-[13.5px] w-[13.5px] translate-y-[2px] text-[#8a8f98]" />
              <span>Email</span>
            </a>
          </div>
        </div>

        {/* Bottom Utility Link Row (desktop only — mobile uses bottom pill dock) */}
        <div
          style={{ animationDelay: "540ms" }}
          className="home-reveal mt-6 hidden flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#23252a] pt-5 text-[13.5px] font-medium text-[#62666d] min-[960px]:flex"
        >
          <Link
            href="/about"
            className="text-[#d0d6e0] transition-colors hover:text-[#f7f8f8]"
          >
            About me
          </Link>

          <a
            href="/Shubham_Redkar_Product_Designer.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex cursor-pointer items-center gap-1.5 text-[#8a8f98] transition-colors hover:text-[#f7f8f8]"
          >
            <DownloadIcon className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>
        </div>
      </div>

      {/* Balanced bottom spacer on desktop so bio sits cleanly in center */}
      <div className="hidden h-9 min-[960px]:block" aria-hidden="true" />
    </aside>
  );
}
