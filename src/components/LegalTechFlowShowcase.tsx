"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";

export type LegalTechFlowKind =
  | "hero"
  | "research"
  | "drafting"
  | "comparison"
  | "precedents";

interface FlowStep {
  label: string;
  image: string;
  alt: string;
  cursorX: number;
  cursorY: number;
  scale: number;
  originX: number;
  originY: number;
  durationMs: number;
}

const FLOW_STEPS: Record<LegalTechFlowKind, FlowStep[]> = {
  hero: [
    {
      label: "1. AI Legal Research & Statutes",
      image: "/projects/legaltech/ai-search.png",
      alt: "AI Legal Research across IPC, Companies Act, and IT Act",
      cursorX: 48,
      cursorY: 36,
      scale: 1.12,
      originX: 48,
      originY: 36,
      durationMs: 1850,
    },
    {
      label: "2. Context-Aware Document Drafting",
      image: "/projects/legaltech/document-drafted.png",
      alt: "Contract for Service Agreement drafting workspace",
      cursorX: 72,
      cursorY: 26,
      scale: 1.14,
      originX: 70,
      originY: 28,
      durationMs: 1850,
    },
    {
      label: "3. Side-by-Side Diff & AI Tone Rewrite",
      image: "/projects/legaltech/document-comparison.png",
      alt: "Original vs Updated legal document comparison",
      cursorX: 68,
      cursorY: 44,
      scale: 1.14,
      originX: 66,
      originY: 44,
      durationMs: 1950,
    },
    {
      label: "4. Mobile Precedents & Hearing Timeline",
      image: "/projects/legaltech/precedents-mobile.png",
      alt: "Mobile Precedents Research and Case Details",
      cursorX: 64,
      cursorY: 56,
      scale: 1.14,
      originX: 64,
      originY: 56,
      durationMs: 2000,
    },
  ],
  research: [
    {
      label: "Query IPC 1860, Companies & IT Acts",
      image: "/projects/legaltech/ai-search.png",
      alt: "Structured legal framework overview",
      cursorX: 46,
      cursorY: 42,
      scale: 1.18,
      originX: 46,
      originY: 42,
      durationMs: 1900,
    },
    {
      label: "Bookmark, Export & Rewrite Answer",
      image: "/projects/legaltech/ai-search.png",
      alt: "Research action bar with Bookmark, Share, Export, Rewrite",
      cursorX: 72,
      cursorY: 54,
      scale: 1.22,
      originX: 72,
      originY: 54,
      durationMs: 1800,
    },
    {
      label: "Switch Result / Documents / Updates",
      image: "/projects/legaltech/ai-search-split.png",
      alt: "Split-screen AI Search and Explore Library view",
      cursorX: 54,
      cursorY: 36,
      scale: 1.16,
      originX: 54,
      originY: 36,
      durationMs: 1950,
    },
  ],
  drafting: [
    {
      label: "Attach Files & Folders Context",
      image: "/projects/legaltech/document-drafted.png",
      alt: "Files & Folders context pills",
      cursorX: 74,
      cursorY: 20,
      scale: 1.22,
      originX: 74,
      originY: 20,
      durationMs: 1850,
    },
    {
      label: "Explore Suggested Legal Questions",
      image: "/projects/legaltech/document-drafted.png",
      alt: "Suggested questions panel",
      cursorX: 72,
      cursorY: 52,
      scale: 1.2,
      originX: 72,
      originY: 52,
      durationMs: 1850,
    },
    {
      label: "Toggle Snippets / Document View",
      image: "/projects/legaltech/document-drafted.png",
      alt: "Snippets and Document mode toggle",
      cursorX: 34,
      cursorY: 88,
      scale: 1.2,
      originX: 34,
      originY: 84,
      durationMs: 1850,
    },
  ],
  comparison: [
    {
      label: "Inspect Original Clause Highlight",
      image: "/projects/legaltech/document-comparison.png",
      alt: "Original document red highlight",
      cursorX: 30,
      cursorY: 36,
      scale: 1.22,
      originX: 30,
      originY: 36,
      durationMs: 1850,
    },
    {
      label: "Prompt AI Tone Rewrite",
      image: "/projects/legaltech/document-comparison.png",
      alt: "Updated document AI tone prompt",
      cursorX: 68,
      cursorY: 24,
      scale: 1.22,
      originX: 68,
      originY: 24,
      durationMs: 1850,
    },
    {
      label: "Verify Diff & Save Changes",
      image: "/projects/legaltech/document-comparison.png",
      alt: "Green diff highlight and Save Changes CTA",
      cursorX: 84,
      cursorY: 62,
      scale: 1.2,
      originX: 82,
      originY: 60,
      durationMs: 1950,
    },
  ],
  precedents: [
    {
      label: "Scan Ranked Precedents (95% Match)",
      image: "/projects/legaltech/precedents-mobile.png",
      alt: "Mobile Precedents Research results list",
      cursorX: 28,
      cursorY: 42,
      scale: 1.2,
      originX: 28,
      originY: 42,
      durationMs: 1850,
    },
    {
      label: "Inspect Case Metadata & Coram",
      image: "/projects/legaltech/precedents-mobile.png",
      alt: "Case Status, Filing Number, and Coram",
      cursorX: 68,
      cursorY: 34,
      scale: 1.22,
      originX: 68,
      originY: 34,
      durationMs: 1850,
    },
    {
      label: "Track Next Hearing Timeline",
      image: "/projects/legaltech/precedents-mobile.png",
      alt: "Case Details hearing timeline",
      cursorX: 68,
      cursorY: 72,
      scale: 1.22,
      originX: 68,
      originY: 72,
      durationMs: 1950,
    },
  ],
};

function AnimatedCursor({
  x,
  y,
  clicking,
}: {
  x: number;
  y: number;
  clicking: boolean;
}) {
  return (
    <div
      style={{
        left: `${x}%`,
        top: `${y}%`,
        transition:
          "left 650ms cubic-bezier(0.22, 1, 0.36, 1), top 650ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className="pointer-events-none absolute z-30 -translate-x-1 -translate-y-1"
    >
      {clicking && (
        <span className="absolute -top-2 -left-2 h-7 w-7 animate-ping rounded-full bg-[#5e6ad2]/45" />
      )}
      <svg
        viewBox="0 0 24 24"
        className={`h-5 w-5 drop-shadow-[0_3px_8px_rgba(0,0,0,0.65)] transition-transform duration-150 ${
          clicking ? "scale-90" : "scale-100"
        }`}
      >
        <path
          d="M5 3l13.5 9.2-6.1 1.3-2.9 5.5L5 3Z"
          fill="#f7f8f8"
          stroke="#08090a"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function LegalTechFlowShowcase({
  kind,
  caption,
}: {
  kind: LegalTechFlowKind;
  caption?: string;
}) {
  const steps = FLOW_STEPS[kind];
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [clicking, setClicking] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const current = steps[stepIndex];
    const clickTimer = setTimeout(
      () => setClicking(true),
      Math.max(300, current.durationMs - 450)
    );
    const nextTimer = setTimeout(() => {
      setClicking(false);
      setStepIndex((prev) => (prev + 1) % steps.length);
    }, current.durationMs);

    return () => {
      clearTimeout(clickTimer);
      clearTimeout(nextTimer);
    };
  }, [playing, stepIndex, steps]);

  const activeStep = steps[stepIndex];

  return (
    <div className="flex flex-col gap-2">
      <div className="relative flex h-[380px] w-full items-center justify-center overflow-hidden bg-[#0c0d10] p-4 sm:h-[420px]">
        <div
          style={{
            transform: `scale(${activeStep.scale})`,
            transformOrigin: `${activeStep.originX}% ${activeStep.originY}%`,
            transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
          className="relative flex h-full w-full items-center justify-center"
        >
          <Image
            key={activeStep.image}
            src={activeStep.image}
            alt={activeStep.alt}
            width={1200}
            height={800}
            priority={kind === "hero"}
            className="h-auto max-h-[320px] w-auto rounded-lg object-contain shadow-[0_18px_48px_rgba(0,0,0,0.65)] sm:max-h-[360px]"
          />
        </div>

        <AnimatedCursor
          x={activeStep.cursorX}
          y={activeStep.cursorY}
          clicking={clicking}
        />

        <div className="absolute inset-x-3 bottom-3 z-30 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 rounded-full border border-[#23252a] bg-[#08090a]/85 px-2.5 py-1 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#5e6ad2]" />
            <span className="font-mono text-[10.5px] text-[#d0d6e0]">
              {activeStep.label}
            </span>
          </div>

          <div className="flex items-center gap-1.5 rounded-full border border-[#23252a] bg-[#08090a]/85 px-2 py-1 backdrop-blur-md">
            {steps.map((st, idx) => (
              <button
                key={st.label}
                type="button"
                aria-label={`Jump to ${st.label}`}
                onClick={() => {
                  setStepIndex(idx);
                  setClicking(false);
                }}
                className={`h-1.5 cursor-pointer rounded-full transition-all ${
                  idx === stepIndex
                    ? "w-4 bg-[#5e6ad2]"
                    : "w-1.5 bg-[#34343a] hover:bg-[#62666d]"
                }`}
              />
            ))}
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause flow" : "Play flow"}
              className="ml-1 cursor-pointer font-mono text-[10px] text-[#8a8f98] hover:text-[#f7f8f8]"
            >
              {playing ? "❚❚" : "▶"}
            </button>
          </div>
        </div>
      </div>

      {caption && (
        <p className="px-6 font-mono text-[11.5px] text-[#62666d] min-[960px]:px-0">
          {caption}
        </p>
      )}
    </div>
  );
}
