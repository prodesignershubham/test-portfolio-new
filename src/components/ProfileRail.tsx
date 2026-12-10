"use client";

import Image from "next/image";
import React from "react";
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
  return (
    <aside className="flex flex-col justify-center px-6 pt-8 pb-6 min-[960px]:h-dvh min-[960px]:px-0 min-[960px]:py-12">
      {/* Vertically centered Bio Stack */}
      <div className="flex flex-col">
        {/* Header: stacked on desktop, inline avatar + name on compact */}
        <div className="flex items-center gap-4 min-[960px]:flex-col min-[960px]:items-start min-[960px]:gap-5">
          <div className="group relative h-[52px] w-[52px] shrink-0 overflow-hidden rounded-2xl border border-[#23252a] bg-[#141516] ring-1 ring-white/[0.04] min-[960px]:h-[56px] min-[960px]:w-[56px]">
            <Image
              src={PROFILE.avatar}
              alt={PROFILE.name}
              fill
              sizes="56px"
              priority
              className="object-cover object-top grayscale contrast-[1.08] transition-all duration-300 group-hover:scale-105 group-hover:grayscale-0"
            />
          </div>

          <div>
            <p className="text-[20px] leading-[1.25] font-semibold tracking-[-0.025em] text-[#62666d] min-[960px]:text-[26px]">
              {PROFILE.greeting}
            </p>
            <h1 className="text-[22px] leading-[1.2] font-semibold tracking-[-0.025em] text-[#f7f8f8] min-[960px]:text-[28px]">
              {PROFILE.name}
            </h1>
          </div>
        </div>

        {/* 4 Concise Editorial Bio Paragraphs */}
        <div className="mt-5 space-y-4 text-[14.5px] leading-[24px] font-medium text-[#8a8f98] min-[960px]:mt-6 min-[960px]:text-[15.5px] min-[960px]:leading-[27px]">
          <p>
            I’m a{" "}
            <span className="text-[#d0d6e0]">Product Designer</span> with{" "}
            <span className="text-[#d0d6e0]">5+ years</span> of experience. I
            solve 0–1 product problems across SaaS, mobile &amp; internal tools,
            using <FigmaBadgeIcon />{" "}
            <span className="text-[#d0d6e0]">Figma</span>, <ClaudeBadgeIcon />{" "}
            <span className="text-[#d0d6e0]">Claude</span> and{" "}
            <LovableBadgeIcon />{" "}
            <span className="text-[#d0d6e0]">Lovable</span>. I’m obsessed with{" "}
            <span className="text-[#d0d6e0]">Design Systems</span>,{" "}
            <span className="text-[#d0d6e0]">Progressive Disclosure</span> and{" "}
            <span className="text-[#d0d6e0]">Clean interfaces</span>.
          </p>

          <p className="hidden min-[960px]:block">
            I’ve worked across{" "}
            <span className="text-[#d0d6e0]">LegalTech</span>,{" "}
            <span className="text-[#d0d6e0]">FinTech</span>,{" "}
            <span className="text-[#d0d6e0]">PropTech</span>,{" "}
            <span className="text-[#d0d6e0]">PetCare</span>,{" "}
            <span className="text-[#d0d6e0]">Media</span> &amp;{" "}
            <span className="text-[#d0d6e0]">Games</span>, for both{" "}
            <span className="text-[#d0d6e0]">B2B &amp; B2C</span> products.
          </p>

          <p>
            Recently, I’ve been bringing{" "}
            <span className="text-[#d0d6e0]">AI</span> into my workflow and
            shipping <span className="text-[#d0d6e0]">3 products</span> &amp;{" "}
            <span className="text-[#d0d6e0]">100+ screens</span> from discovery
            to delivery. <CraftBenchIcon />
          </p>

          <p>
            Open to work on your product, reach me on{" "}
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#d0d6e0] underline decoration-[#34343a] underline-offset-4 transition-colors hover:text-[#f7f8f8] hover:decoration-[#5e6ad2]"
            >
              <LinkedInInlineIcon className="h-[13.5px] w-[13.5px] text-[#8a8f98]" />
              <span>LinkedIn</span>
            </a>{" "}
            or drop me an{" "}
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1 text-[#d0d6e0] underline decoration-[#34343a] underline-offset-4 transition-colors hover:text-[#f7f8f8] hover:decoration-[#5e6ad2]"
            >
              <MailInlineIcon className="h-[13.5px] w-[13.5px] text-[#8a8f98]" />
              <span>Email</span>
            </a>
            .
          </p>
        </div>

        {/* Bottom Utility Link Row */}
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#23252a] pt-5 text-[13.5px] font-medium text-[#62666d]">
          <button
            type="button"
            onClick={() => onUpcomingNav("About me")}
            className="cursor-pointer text-[#d0d6e0] transition-colors hover:text-[#f7f8f8]"
          >
            About me
          </button>

          <button
            type="button"
            onClick={() => onUpcomingNav("Resume")}
            className="inline-flex cursor-pointer items-center gap-1.5 text-[#8a8f98] transition-colors hover:text-[#f7f8f8]"
          >
            <DownloadIcon className="h-3.5 w-3.5" />
            <span>Resume</span>
          </button>
        </div>
      </div>

      {/* Balanced bottom spacer on desktop so bio sits cleanly in center */}
      <div className="hidden h-9 min-[960px]:block" aria-hidden="true" />
    </aside>
  );
}
