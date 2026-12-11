"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";

export type RealXFlowKind =
  | "hero"
  | "discovery"
  | "legal"
  | "invest"
  | "portfolio";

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

const FLOW_STEPS: Record<RealXFlowKind, FlowStep[]> = {
  hero: [
    {
      label: "1. Fractional Real Estate Value Prop",
      image: "/projects/realx/landing.png",
      alt: "RealX Landing Page",
      cursorX: 40,
      cursorY: 74,
      scale: 1.08,
      originX: 44,
      originY: 66,
      durationMs: 1800,
    },
    {
      label: "2. Browse Marketplace Listings",
      image: "/projects/realx/marketplace.png",
      alt: "RealX Marketplace & Account Setup",
      cursorX: 42,
      cursorY: 68,
      scale: 1.14,
      originX: 44,
      originY: 66,
      durationMs: 1900,
    },
    {
      label: "3. Inspect FRAX Yield & Legal Docs",
      image: "/projects/realx/property-analysis.png",
      alt: "RealX Investment Analysis & Documents",
      cursorX: 48,
      cursorY: 42,
      scale: 1.15,
      originX: 50,
      originY: 42,
      durationMs: 1900,
    },
    {
      label: "4. Select Ownership & Complete Payment",
      image: "/projects/realx/invest-checkout.png",
      alt: "RealX Invest Now Checkout",
      cursorX: 70,
      cursorY: 48,
      scale: 1.14,
      originX: 68,
      originY: 48,
      durationMs: 2100,
    },
  ],
  discovery: [
    {
      label: "Track Account & KYC Readiness",
      image: "/projects/realx/marketplace.png",
      alt: "RealX Account Setup checklist",
      cursorX: 28,
      cursorY: 32,
      scale: 1.22,
      originX: 28,
      originY: 32,
      durationMs: 1800,
    },
    {
      label: "Compare Min Investment & Progress",
      image: "/projects/realx/marketplace.png",
      alt: "RealX Property Marketplace cards",
      cursorX: 52,
      cursorY: 68,
      scale: 1.18,
      originX: 50,
      originY: 68,
      durationMs: 1900,
    },
  ],
  legal: [
    {
      label: "Review FRAX Rate & Net Yield",
      image: "/projects/realx/property-analysis.png",
      alt: "RealX Investment Analysis table",
      cursorX: 34,
      cursorY: 44,
      scale: 1.22,
      originX: 32,
      originY: 44,
      durationMs: 1900,
    },
    {
      label: "Verify Stamp Duty & Fees",
      image: "/projects/realx/property-analysis.png",
      alt: "RealX Transaction cost breakdown",
      cursorX: 80,
      cursorY: 34,
      scale: 1.22,
      originX: 82,
      originY: 34,
      durationMs: 1800,
    },
    {
      label: "Open Legal & Registration Docs",
      image: "/projects/realx/property-analysis.png",
      alt: "RealX Legal Documents list",
      cursorX: 82,
      cursorY: 68,
      scale: 1.22,
      originX: 82,
      originY: 68,
      durationMs: 1900,
    },
  ],
  invest: [
    {
      label: "Complete PAN & KYC Verification",
      image: "/projects/realx/kyc-setup.png",
      alt: "RealX KYC and Digital Asset Account Setup",
      cursorX: 32,
      cursorY: 52,
      scale: 1.18,
      originX: 32,
      originY: 52,
      durationMs: 1900,
    },
    {
      label: "Choose Right to Ownership / Co-ownership",
      image: "/projects/realx/invest-checkout.png",
      alt: "RealX Ownership Type selection",
      cursorX: 24,
      cursorY: 28,
      scale: 1.2,
      originX: 24,
      originY: 28,
      durationMs: 1800,
    },
    {
      label: "Confirm Frax & Complete Payment",
      image: "/projects/realx/invest-checkout.png",
      alt: "RealX Payment Information summary",
      cursorX: 70,
      cursorY: 48,
      scale: 1.2,
      originX: 70,
      originY: 46,
      durationMs: 2000,
    },
  ],
  portfolio: [
    {
      label: "Monitor Owned Fractional Properties",
      image: "/projects/realx/portfolio.png",
      alt: "RealX Portfolio Dashboard",
      cursorX: 46,
      cursorY: 46,
      scale: 1.15,
      originX: 48,
      originY: 46,
      durationMs: 1900,
    },
    {
      label: "Track Post-Investment Status & Docs",
      image: "/projects/realx/portfolio.png",
      alt: "RealX Portfolio metrics and status",
      cursorX: 68,
      cursorY: 62,
      scale: 1.18,
      originX: 66,
      originY: 60,
      durationMs: 1900,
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
        <span className="absolute -top-2 -left-2 h-7 w-7 animate-ping rounded-full bg-[#38bdf8]/45" />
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

export function RealXFlowShowcase({
  kind,
  caption,
}: {
  kind: RealXFlowKind;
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
            <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8]" />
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
                    ? "w-4 bg-[#38bdf8]"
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
