"use client";

import React, { useEffect, useRef, useState } from "react";

interface AdCheckerVideoPlayerProps {
  src: string;
  poster?: string;
  title: string;
  steps: string[];
  accent?: string;
  panOnPlay?: boolean;
}

export function AdCheckerVideoPlayer({
  src,
  poster,
  title,
  steps,
  accent = "#4cb782",
  panOnPlay = false,
}: AdCheckerVideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [userPaused, setUserPaused] = useState(false);
  const [isNearViewport, setIsNearViewport] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsNearViewport(true);
          const video = videoRef.current;
          if (video && !userPaused && video.paused) {
            video.play().catch(() => {});
            setPlaying(true);
          }
        } else {
          const video = videoRef.current;
          if (video && !video.paused) {
            video.pause();
            setPlaying(false);
          }
        }
      },
      { rootMargin: "450px 0px", threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [userPaused]);

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration || Number.isNaN(video.duration)) return;
    const ratio = video.currentTime / video.duration;
    setProgress(ratio);
    const idx = Math.min(
      steps.length - 1,
      Math.floor(ratio * steps.length)
    );
    if (idx !== activeStep) {
      setActiveStep(idx);
    }
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      setUserPaused(false);
      video.play().catch(() => {});
      setPlaying(true);
    } else {
      setUserPaused(true);
      video.pause();
      setPlaying(false);
    }
  };

  const jumpToStep = (idx: number) => {
    const video = videoRef.current;
    if (!video || !video.duration || Number.isNaN(video.duration)) return;
    video.currentTime = (idx / steps.length) * video.duration;
    setActiveStep(idx);
    if (video.paused) {
      video.play();
      setPlaying(true);
    }
  };

  // Smooth vertical pan from +6% (top) to -6% (bottom) while zoomed 1.22x
  const panY = panOnPlay ? 6 - progress * 12 : 0;

  return (
    <div ref={containerRef} className="relative w-full overflow-hidden bg-[#101216]">
      {!isReady && (
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 flex items-center justify-center bg-[#101216]"
        >
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#23252a] border-t-[#8a8f98]" />
        </div>
      )}
      <div
        style={
          panOnPlay
            ? {
                transform: `scale(1.22) translateY(${panY}%)`,
                transition: "transform 280ms linear",
              }
            : undefined
        }
        className="w-full"
      >
        <video
          ref={videoRef}
          src={isNearViewport ? src : undefined}
          poster={poster}
          preload={isNearViewport ? "auto" : "none"}
          autoPlay={isNearViewport}
          loop
          muted
          playsInline
          onLoadedData={() => setIsReady(true)}
          onTimeUpdate={handleTimeUpdate}
          aria-label={title}
          className={`mx-auto max-h-[620px] w-full bg-[#101216] object-contain transition-opacity duration-300 ${
            isReady ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>

      {/* Bottom Interactive Controls Overlay (matching Pupperazy / RealX / LegalTech) */}
      <div className="absolute inset-x-3 bottom-3 z-20 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 rounded-full border border-[#23252a] bg-[#08090a]/85 px-2.5 py-1 backdrop-blur-md">
          <span
            style={{ backgroundColor: accent }}
            className="h-1.5 w-1.5 rounded-full"
          />
          <span className="font-mono text-[10.5px] text-[#d0d6e0]">
            {steps[activeStep] ?? title}
          </span>
        </div>

        <div className="flex items-center gap-1.5 rounded-full border border-[#23252a] bg-[#08090a]/85 px-2 py-1 backdrop-blur-md">
          {steps.map((label, idx) => (
            <button
              key={label}
              type="button"
              aria-label={`Jump to ${label}`}
              onClick={() => jumpToStep(idx)}
              style={idx === activeStep ? { backgroundColor: accent } : undefined}
              className={`h-1.5 cursor-pointer rounded-full transition-all ${
                idx === activeStep
                  ? "w-4"
                  : "w-1.5 bg-[#34343a] hover:bg-[#62666d]"
              }`}
            />
          ))}
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? "Pause video" : "Play video"}
            className="ml-1 cursor-pointer font-mono text-[10px] text-[#8a8f98] hover:text-[#f7f8f8]"
          >
            {playing ? "❚❚" : "▶"}
          </button>
        </div>
      </div>
    </div>
  );
}
