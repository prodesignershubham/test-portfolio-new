import Image from "next/image";
import React from "react";

export type StoryboardKind = "adchecker" | "pupperazy" | "realx" | "legaltech";

const STORYBOARDS: Record<
  StoryboardKind,
  { src: string; alt: string; title: string }
> = {
  adchecker: {
    src: "/storyboards/adchecker.jpg",
    alt: "AdChecker 4-panel UX problem storyboard: Ad Brief Sent, Manual Rule Hunt, Scattered Feedback, Lost Version History",
    title: "User Problem Storyboard · Compliance Review Chaos",
  },
  pupperazy: {
    src: "/storyboards/pupperazy.jpg",
    alt: "Pupperazy 4-panel UX problem storyboard: WhatsApp Search, Uncertain Slots, Multi-Pet Overload, Missing History",
    title: "User Problem Storyboard · Fragmented Pet Care",
  },
  realx: {
    src: "/storyboards/realx.jpg",
    alt: "RealX 4-panel UX problem storyboard: High Capital Barrier, Offline Brokers, Dense Legal Jargon, Post-Purchase Anxiety",
    title: "User Problem Storyboard · High-Barrier Property Investing",
  },
  legaltech: {
    src: "/storyboards/legaltech.jpg",
    alt: "AI Legal-tech 4-panel UX problem storyboard: Scattered Bare Acts, Hours of Precedents, Contextless Drafting, Manual Line-by-Line Diff",
    title: "User Problem Storyboard · Manual Case Law & Drafting",
  },
};

export function ProblemStoryboard({ kind }: { kind: StoryboardKind }) {
  const board = STORYBOARDS[kind];

  return (
    <figure className="cs-breakout flex flex-col gap-2.5">
      <p className="px-6 font-mono text-[11px] tracking-wider text-[#62666d] uppercase min-[960px]:px-0">
        {board.title}
      </p>
      <div className="overflow-hidden border-y border-[#34343a] bg-[#0f1011] shadow-[0_24px_64px_rgba(0,0,0,0.65)] min-[960px]:rounded-[14px] min-[960px]:border">
        <Image
          src={board.src}
          alt={board.alt}
          width={1600}
          height={900}
          className="h-auto w-full object-cover"
        />
      </div>
    </figure>
  );
}
