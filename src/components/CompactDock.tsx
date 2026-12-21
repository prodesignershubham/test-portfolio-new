"use client";

import Link from "next/link";
import React from "react";
import { PROFILE } from "@/data/portfolio";
import {
  HomeIcon,
  LinkedInInlineIcon,
  MailInlineIcon,
} from "./BrandIcons";

function AlienIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12 2.5C7 2.5 4 6.2 4 10.6c0 4.8 4.4 9.9 8 10.9 3.6-1 8-6.1 8-10.9 0-4.4-3-8.1-8-8.1Z" />
      <ellipse cx="9" cy="11.2" rx="1.6" ry="2.2" transform="rotate(-18 9 11.2)" fill="currentColor" stroke="none" />
      <ellipse cx="15" cy="11.2" rx="1.6" ry="2.2" transform="rotate(18 15 11.2)" fill="currentColor" stroke="none" />
      <path d="M10.2 16.2c.6.4 1.2.6 1.8.6s1.2-.2 1.8-.6" />
    </svg>
  );
}

export function CompactDock() {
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

        <Link
          href="/about"
          aria-label="About me"
          className="flex h-9 w-9 items-center justify-center rounded-full text-[#8a8f98] transition-colors hover:bg-[#191a1b] hover:text-[#f7f8f8]"
        >
          <AlienIcon className="h-[17px] w-[17px]" />
        </Link>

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
