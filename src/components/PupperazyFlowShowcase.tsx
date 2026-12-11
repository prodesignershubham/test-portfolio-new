"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";

export type PupperazyFlowKind =
  | "hero"
  | "services"
  | "slots"
  | "multipet"
  | "checkout"
  | "retention";

interface FlowStep {
  label: string;
  image: string;
  alt: string;
  cursorX: number; // % 0..100
  cursorY: number; // % 0..100
  scale: number;
  originX: number; // % 0..100
  originY: number; // % 0..100
  durationMs: number;
}

const FLOW_STEPS: Record<PupperazyFlowKind, FlowStep[]> = {
  hero: [
    {
      label: "1. Select Wellness & Care",
      image: "/projects/pupperazy/home-services.png",
      alt: "Pupperazy Home — All Services",
      cursorX: 50,
      cursorY: 42,
      scale: 1.08,
      originX: 50,
      originY: 42,
      durationMs: 1800,
    },
    {
      label: "2. Pick Date & 09:00 AM Slot",
      image: "/projects/pupperazy/booking-slots.png",
      alt: "Pupperazy Date & Slot Selection",
      cursorX: 66,
      cursorY: 42,
      scale: 1.18,
      originX: 68,
      originY: 42,
      durationMs: 1900,
    },
    {
      label: "3. Select Clara & Shiro (Max 2)",
      image: "/projects/pupperazy/multi-pet.png",
      alt: "Pupperazy Pet Details — Max 2 pets policy",
      cursorX: 54,
      cursorY: 40,
      scale: 1.16,
      originX: 52,
      originY: 40,
      durationMs: 1900,
    },
    {
      label: "4. Summary, UPI & Confirmation",
      image: "/projects/pupperazy/checkout-confirm.png",
      alt: "Pupperazy Appointment Summary, Payment & Confirmation",
      cursorX: 84,
      cursorY: 36,
      scale: 1.14,
      originX: 82,
      originY: 38,
      durationMs: 2100,
    },
  ],
  services: [
    {
      label: "Check Bandra West location",
      image: "/projects/pupperazy/home-services.png",
      alt: "Pupperazy Home location header",
      cursorX: 44,
      cursorY: 16,
      scale: 1.22,
      originX: 48,
      originY: 14,
      durationMs: 1700,
    },
    {
      label: "Compare Wellness & Grooming",
      image: "/projects/pupperazy/home-services.png",
      alt: "Pupperazy Available Services",
      cursorX: 50,
      cursorY: 44,
      scale: 1.14,
      originX: 50,
      originY: 44,
      durationMs: 1800,
    },
    {
      label: "Emergency Care quick call",
      image: "/projects/pupperazy/home-services.png",
      alt: "Pupperazy Emergency Care banner",
      cursorX: 54,
      cursorY: 82,
      scale: 1.18,
      originX: 50,
      originY: 82,
      durationMs: 1800,
    },
  ],
  slots: [
    {
      label: "Review What's Included",
      image: "/projects/pupperazy/booking-slots.png",
      alt: "Pupperazy Service Details — How it works",
      cursorX: 30,
      cursorY: 54,
      scale: 1.18,
      originX: 28,
      originY: 52,
      durationMs: 1800,
    },
    {
      label: "Select Tue 22 April",
      image: "/projects/pupperazy/booking-slots.png",
      alt: "Pupperazy Date selection",
      cursorX: 70,
      cursorY: 18,
      scale: 1.24,
      originX: 72,
      originY: 18,
      durationMs: 1700,
    },
    {
      label: "Pick Morning / Evening slot",
      image: "/projects/pupperazy/booking-slots.png",
      alt: "Pupperazy Time slot selection",
      cursorX: 68,
      cursorY: 46,
      scale: 1.2,
      originX: 70,
      originY: 46,
      durationMs: 1900,
    },
  ],
  multipet: [
    {
      label: "Select Clara (1/2)",
      image: "/projects/pupperazy/multi-pet.png",
      alt: "Select Clara",
      cursorX: 62,
      cursorY: 22,
      scale: 1.2,
      originX: 52,
      originY: 24,
      durationMs: 1600,
    },
    {
      label: "Select Shiro (2/2)",
      image: "/projects/pupperazy/multi-pet.png",
      alt: "Select Shiro",
      cursorX: 62,
      cursorY: 32,
      scale: 1.2,
      originX: 52,
      originY: 34,
      durationMs: 1600,
    },
    {
      label: "Max 2 pets for single appointment",
      image: "/projects/pupperazy/multi-pet.png",
      alt: "Max 2 pets policy badge",
      cursorX: 50,
      cursorY: 48,
      scale: 1.22,
      originX: 50,
      originY: 48,
      durationMs: 1900,
    },
    {
      label: "Proceed to Address ›",
      image: "/projects/pupperazy/multi-pet.png",
      alt: "Address CTA",
      cursorX: 58,
      cursorY: 84,
      scale: 1.16,
      originX: 55,
      originY: 84,
      durationMs: 1700,
    },
  ],
  checkout: [
    {
      label: "Apply First100 & PetPoints",
      image: "/projects/pupperazy/checkout-confirm.png",
      alt: "Appointment Summary with First100 and PetPoints",
      cursorX: 31,
      cursorY: 50,
      scale: 1.24,
      originX: 30,
      originY: 48,
      durationMs: 1900,
    },
    {
      label: "Choose Google Pay / UPI",
      image: "/projects/pupperazy/checkout-confirm.png",
      alt: "Payment Options screen",
      cursorX: 58,
      cursorY: 28,
      scale: 1.24,
      originX: 58,
      originY: 28,
      durationMs: 1800,
    },
    {
      label: "Booking Confirmed",
      image: "/projects/pupperazy/checkout-confirm.png",
      alt: "Booking Confirmation screen",
      cursorX: 86,
      cursorY: 32,
      scale: 1.2,
      originX: 86,
      originY: 32,
      durationMs: 2000,
    },
  ],
  retention: [
    {
      label: "Switch pet · Shiro records",
      image: "/projects/pupperazy/health-records.png",
      alt: "Pupperazy Medical Records",
      cursorX: 56,
      cursorY: 16,
      scale: 1.18,
      originX: 52,
      originY: 18,
      durationMs: 1800,
    },
    {
      label: "Inspect visit timeline",
      image: "/projects/pupperazy/health-records.png",
      alt: "Medical Records timeline",
      cursorX: 50,
      cursorY: 46,
      scale: 1.16,
      originX: 50,
      originY: 46,
      durationMs: 1800,
    },
    {
      label: "Earn & spend PetPoints",
      image: "/projects/pupperazy/petpoints.png",
      alt: "PetPoints Won & Spent screens",
      cursorX: 38,
      cursorY: 24,
      scale: 1.18,
      originX: 40,
      originY: 26,
      durationMs: 2000,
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
        <span className="absolute -top-2 -left-2 h-7 w-7 animate-ping rounded-full bg-[#f2994a]/45" />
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

export function PupperazyFlowShowcase({
  kind,
  caption,
}: {
  kind: PupperazyFlowKind;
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
      <div className="relative flex h-[400px] w-full items-center justify-center overflow-hidden bg-[#0c0d10] p-4 sm:h-[440px]">
        {/* Animated Camera Viewport over the real Figma screen as-is */}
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
            width={1100}
            height={800}
            priority={kind === "hero"}
            className="h-auto max-h-[340px] w-auto rounded-lg object-contain shadow-[0_18px_48px_rgba(0,0,0,0.65)] sm:max-h-[380px]"
          />
        </div>

        {/* Animated Pointer Cursor */}
        <AnimatedCursor
          x={activeStep.cursorX}
          y={activeStep.cursorY}
          clicking={clicking}
        />

        {/* Bottom Interactive Controls Overlay */}
        <div className="absolute inset-x-3 bottom-3 z-30 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 rounded-full border border-[#23252a] bg-[#08090a]/85 px-2.5 py-1 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#f2994a]" />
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
                    ? "w-4 bg-[#f2994a]"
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
