"use client";

import React from "react";
import { PROFILE } from "@/data/portfolio";
import {
  AboutIcon,
  HomeIcon,
  LinkedInInlineIcon,
  MailInlineIcon,
} from "./BrandIcons";

interface CompactDockProps {
  onUpcomingNav: (label: string) => void;
}

export function CompactDock({ onUpcomingNav }: CompactDockProps) {
  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-5 left-1/2 z-40 -translate-x-1/2 min-[960px]:hidden"
    >
      <div className="flex items-center gap-1 rounded-full border border-[#23252a] bg-[#141516]/90 px-2 py-1.5 shadow-[0_14px_36px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl">
        <a
          href="#top"
          aria-current="page"
          aria-label="Home"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1d1f24] text-[#f7f8f8] ring-1 ring-white/[0.08]"
        >
          <HomeIcon className="h-4 w-4" />
        </a>

        <button
          type="button"
          onClick={() => onUpcomingNav("About me")}
          aria-label="About me"
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#8a8f98] transition-colors hover:bg-[#191a1b] hover:text-[#f7f8f8]"
        >
          <AboutIcon className="h-4 w-4" />
        </button>

        <span aria-hidden="true" className="mx-1 h-4 w-px bg-[#23252a]" />

        <a
          href={`mailto:${PROFILE.email}`}
          aria-label="Send email"
          className="flex h-9 w-9 items-center justify-center rounded-full text-[#8a8f98] transition-colors hover:bg-[#191a1b] hover:text-[#f7f8f8]"
        >
          <MailInlineIcon className="h-4 w-4" />
        </a>

        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="flex h-9 w-9 items-center justify-center rounded-full text-[#8a8f98] transition-colors hover:bg-[#191a1b] hover:text-[#f7f8f8]"
        >
          <LinkedInInlineIcon className="h-4 w-4" />
        </a>
      </div>
    </nav>
  );
}
