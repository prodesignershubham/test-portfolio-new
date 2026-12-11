"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CompactDock } from "@/components/CompactDock";
import { ProfileRail } from "@/components/ProfileRail";
import { TimelineStage } from "@/components/TimelineStage";
import { TIMELINE_PROJECTS, TimelineProject } from "@/data/portfolio";

export default function Home() {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);
  const [toast, setToast] = useState<{ title: string; detail: string } | null>(
    null
  );
  const wheelLockRef = useRef(0);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = (title: string, detail: string) => {
    setToast({ title, detail });
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 2800);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Keyboard navigation across timeline projects
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        setActiveIndex((prev) =>
          Math.min(TIMELINE_PROJECTS.length - 1, prev + 1)
        );
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        setActiveIndex((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Smooth desktop wheel / trackpad stepping across the vertical timeline
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (window.innerWidth < 960) return;
      const now = Date.now();
      if (now - wheelLockRef.current < 240) return;

      const delta =
        Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) < 16) return;

      wheelLockRef.current = now;
      if (delta > 0) {
        setActiveIndex((prev) =>
          Math.min(TIMELINE_PROJECTS.length - 1, prev + 1)
        );
      } else {
        setActiveIndex((prev) => Math.max(0, prev - 1));
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    return () => window.removeEventListener("wheel", handleWheel);
  }, []);

  const handleOpenProject = (project: TimelineProject) => {
    if (
      project.slug === "ai-legal-tech" ||
      project.slug === "adchecker" ||
      project.slug === "pupperazy" ||
      project.slug === "realx"
    ) {
      router.push(`/projects/${project.slug}`);
      return;
    }
    showToast(
      `${project.title} (${project.dateLabel})`,
      "Case study page ready to build together next"
    );
  };

  const handleUpcomingNav = (label: string) => {
    showToast(
      label,
      `${label} view is next up — let's build it together after reviewing this page`
    );
  };

  return (
    <main
      id="top"
      className="relative min-h-dvh w-full bg-[#08090a] min-[960px]:h-dvh min-[960px]:overflow-hidden"
    >
      {/* Subtle Linear top ambient sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 42% at 50% -12%, rgba(94, 106, 210, 0.085), transparent 72%)",
        }}
      />

      {/* 7-column desktop shell / stacked compact shell */}
      <div className="profile-shell-columns relative z-10">
        {/* Column 1-2: flexible left outer gutter & padding on desktop */}
        <div className="hidden min-[960px]:block" aria-hidden="true" />
        <div className="hidden min-[960px]:block" aria-hidden="true" />

        {/* Column 3: Sticky Left Profile & Nav Rail */}
        <ProfileRail onUpcomingNav={handleUpcomingNav} />

        {/* Column 4: center gap on desktop */}
        <div className="hidden min-[960px]:block" aria-hidden="true" />

        {/* Columns 5-7 (desktop) + Compact Horizontal Strip (< 960px) */}
        <TimelineStage
          activeIndex={activeIndex}
          onChangeIndex={setActiveIndex}
          onOpenProject={handleOpenProject}
        />
      </div>

      {/* Fixed Bottom Pill Dock on compact screens (< 960px) */}
      <CompactDock onUpcomingNav={handleUpcomingNav} />

      {/* Linear-style subtle status toast for secondary pages/case studies */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-toast-in fixed bottom-20 left-1/2 z-50 flex max-w-[calc(100vw-32px)] items-center gap-2.5 rounded-full border border-[#34343a] bg-[#141516]/95 px-4 py-2 text-[13px] shadow-[0_16px_40px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl min-[960px]:bottom-6"
        >
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#5e6ad2] shadow-[0_0_8px_#5e6ad2]" />
          <span className="font-medium text-[#f7f8f8]">{toast.title}</span>
          <span className="hidden text-[#62666d] sm:inline">·</span>
          <span className="hidden truncate text-[#8a8f98] sm:inline">
            {toast.detail}
          </span>
        </div>
      )}
    </main>
  );
}
