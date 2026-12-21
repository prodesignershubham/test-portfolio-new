"use client";

import React, { useEffect, useRef, useState } from "react";

type TimeMode = "day" | "night";
type FocusPreset = "full" | "char-day" | "cat-day" | "night-pair";

const SCENE_W = 1024;
const SCENE_H = 576;

const FOCUS_PRESETS: Record<
  FocusPreset,
  { label: string; cx: number; cy: number; zoom: number }
> = {
  full: { label: "Full Scene", cx: 512, cy: 288, zoom: 1 },
  "char-day": { label: "Developer (Day)", cx: 495, cy: 258, zoom: 2.3 },
  "cat-day": { label: "Cat (Day)", cx: 594, cy: 286, zoom: 4.0 },
  "night-pair": { label: "Sleeper & Cat (Night)", cx: 422, cy: 230, zoom: 3.0 },
};

function loadImg(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load ${src}`));
    img.src = src;
  });
}

export default function RigTestPage() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [timeMode, setTimeMode] = useState<TimeMode>("day");
  const [zoom, setZoom] = useState<number>(1);
  const [focus, setFocus] = useState<FocusPreset>("full");
  const [breathingOn, setBreathingOn] = useState<boolean>(true);
  const [compareMaster, setCompareMaster] = useState<boolean>(false);
  const [pixelated, setPixelated] = useState<boolean>(false);
  const [loaded, setLoaded] = useState<boolean>(false);

  const simRef = useRef({
    timeMode: "day" as TimeMode,
    zoom: 1,
    focus: "full" as FocusPreset,
    breathingOn: true,
    compareMaster: false,
    pixelated: false,
  });

  useEffect(() => { simRef.current.timeMode = timeMode; }, [timeMode]);
  useEffect(() => { simRef.current.zoom = zoom; }, [zoom]);
  useEffect(() => { simRef.current.focus = focus; }, [focus]);
  useEffect(() => { simRef.current.breathingOn = breathingOn; }, [breathingOn]);
  useEffect(() => { simRef.current.compareMaster = compareMaster; }, [compareMaster]);
  useEffect(() => { simRef.current.pixelated = pixelated; }, [pixelated]);

  useEffect(() => {
    let cancelled = false;
    let rafId = 0;

    async function init() {
      const assetPaths = {
        masterDay: "/assets/scene/masters/scene-day-master.png",
        masterNight: "/assets/scene/masters/scene-night-master.png",
        plateDay: "/assets/scene/plates/scene-day-reconstructed.png",
        plateNight: "/assets/scene/plates/scene-night-reconstructed.png",
        shadowCharDay: "/assets/scene/rigs/character-day/character-day-shadow.png",
        shadowCatDay: "/assets/scene/rigs/cat-day/cat-day-shadow.png",
        shadowCharNight: "/assets/scene/rigs/character-night/character-night-shadow.png",
        shadowCatNight: "/assets/scene/rigs/cat-night/cat-night-shadow.png",
        charDayCutout: "/assets/scene/rigs/character-day/character-day-cutout.png",
        charNightCutout: "/assets/scene/rigs/character-night/character-night-cutout.png",
        catDayCutout: "/assets/scene/rigs/cat-day/cat-day-cutout.png",
        catNightCutout: "/assets/scene/rigs/cat-night/cat-night-cutout.png",
      };

      const entries = await Promise.all(
        Object.entries(assetPaths).map(async ([k, v]) => [k, await loadImg(v)] as const)
      );
      if (cancelled) return;
      const imgs = Object.fromEntries(entries) as Record<
        keyof typeof assetPaths,
        HTMLImageElement
      >;
      setLoaded(true);

      const render = (nowMs: number) => {
        if (cancelled) return;
        const t = nowMs / 1000;
        const s = simRef.current;

        const canvas = canvasRef.current;
        if (canvas) {
          const ctx = canvas.getContext("2d");
          if (ctx) {
            ctx.clearRect(0, 0, SCENE_W, SCENE_H);
            ctx.imageSmoothingEnabled = !s.pixelated;

            const preset = FOCUS_PRESETS[s.focus];
            const activeZoom = s.focus === "full" ? s.zoom : Math.max(s.zoom, preset.zoom);

            ctx.save();
            ctx.translate(SCENE_W / 2, SCENE_H / 2);
            ctx.scale(activeZoom, activeZoom);
            ctx.translate(-preset.cx, -preset.cy);

            if (s.compareMaster) {
              // Exact original master artwork for side-by-side / toggle comparison
              ctx.drawImage(
                s.timeMode === "day" ? imgs.masterDay : imgs.masterNight,
                0,
                0,
                SCENE_W,
                SCENE_H
              );
            } else if (s.timeMode === "day") {
              // 1. Reconstructed Day Plate
              ctx.drawImage(imgs.plateDay, 0, 0, SCENE_W, SCENE_H);

              // 2. Contact shadows
              ctx.drawImage(imgs.shadowCharDay, 422, 152, 152, 218);
              ctx.drawImage(imgs.shadowCatDay, 562, 236, 64, 100);

              // 3. Cat Day in exact rest pose
              ctx.drawImage(imgs.catDayCutout, 562, 236, 64, 100);

              // 4. Developer Day: pixel-accurate rest base + subtle chest-only breathing
              ctx.drawImage(imgs.charDayCutout, 422, 152, 152, 218);

              if (s.breathingOn) {
                // Smooth 0.22 Hz chest-only rise (y: 218..298 in scene, x: 444..508)
                // Neck/head (y < 218), hands/legs/feet (y > 298) remain 100% stationary.
                const phase = (Math.sin(t * Math.PI * 2 * 0.22) + 1) * 0.5; // 0..1 inhale
                const maxLift = 0.7; // subtle 0.7px chest rise

                // Local cutout coords: chest box is x: 22..86 (w=64), y: 66..146 (h=80)
                const cx = 22;
                const cy = 66;
                const cw = 64;
                const ch = 80;

                for (let row = 0; row < ch; row++) {
                  const v = row / ch; // 0 at collar, 1 above hands
                  // Bell curve peaking at mid-chest (v=0.45), zero at top & bottom boundaries
                  const bell = Math.sin(v * Math.PI);
                  const lift = phase * maxLift * bell * bell;
                  if (lift < 0.01) continue;

                  // Sample 1px horizontal strip and shift upward by `lift`
                  ctx.drawImage(
                    imgs.charDayCutout,
                    cx,
                    cy + row,
                    cw,
                    1,
                    422 + cx,
                    152 + cy + row - lift,
                    cw,
                    1.2
                  );
                }
              }
            } else {
              // NIGHT MODE: exact pixel-accurate rest poses (no animations yet)
              ctx.drawImage(imgs.plateNight, 0, 0, SCENE_W, SCENE_H);
              ctx.drawImage(imgs.shadowCharNight, 356, 174, 126, 112);
              ctx.drawImage(imgs.shadowCatNight, 412, 236, 66, 46);
              ctx.drawImage(imgs.charNightCutout, 356, 174, 126, 112);
              ctx.drawImage(imgs.catNightCutout, 412, 236, 66, 46);
            }

            ctx.restore();
          }
        }
        rafId = requestAnimationFrame(render);
      };

      rafId = requestAnimationFrame(render);
    }

    init();
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 p-6 flex flex-col items-center gap-4">
      <div className="w-full max-w-5xl flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold tracking-tight">
            Rig Baseline — Rest Poses &amp; Daytime Chest Breathing
          </h1>
          <p className="text-xs text-zinc-400">
            {loaded
              ? compareMaster
                ? "Showing: ORIGINAL MASTER ARTWORK (pixel reference)"
                : breathingOn && timeMode === "day"
                  ? "Showing: Reconstructed Plate + Rest Cutouts + Subtle Chest Breathing Only"
                  : "Showing: Reconstructed Plate + Exact Pixel-Accurate Rest Pose"
              : "Loading assets..."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <button
            onClick={() => setTimeMode((m) => (m === "day" ? "night" : "day"))}
            className="px-3 py-1.5 rounded bg-amber-500/20 border border-amber-400/40 text-amber-200 hover:bg-amber-500/30"
          >
            Scene: {timeMode.toUpperCase()}
          </button>
          <button
            onClick={() => setBreathingOn((b) => !b)}
            className={`px-3 py-1.5 rounded border ${
              breathingOn ? "bg-emerald-500/25 border-emerald-400 text-emerald-200" : "bg-zinc-800 border-zinc-700"
            }`}
          >
            Day Chest Breathing: {breathingOn ? "ON" : "OFF (Rest Pose)"}
          </button>
          <button
            onClick={() => setCompareMaster((c) => !c)}
            className={`px-3 py-1.5 rounded border ${
              compareMaster ? "bg-sky-500/25 border-sky-400 text-sky-200" : "bg-zinc-800 border-zinc-700"
            }`}
          >
            {compareMaster ? "View: Original Master" : "View: Rig Composite"}
          </button>
          <button
            onClick={() => setPixelated((p) => !p)}
            className={`px-3 py-1.5 rounded border ${
              pixelated ? "bg-purple-500/25 border-purple-400 text-purple-200" : "bg-zinc-800 border-zinc-700"
            }`}
          >
            Nearest Pixel
          </button>
        </div>
      </div>

      <div className="w-full max-w-5xl rounded-xl overflow-hidden border border-zinc-800 bg-black shadow-2xl">
        <canvas
          ref={canvasRef}
          width={SCENE_W}
          height={SCENE_H}
          className="w-full h-auto block"
        />
      </div>

      <div className="w-full max-w-5xl flex flex-wrap items-center justify-between gap-3 text-xs bg-zinc-900/80 border border-zinc-800 rounded-lg p-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-zinc-400 mr-1">Focus:</span>
          {(Object.keys(FOCUS_PRESETS) as FocusPreset[]).map((key) => (
            <button
              key={key}
              onClick={() => {
                setFocus(key);
                setZoom(FOCUS_PRESETS[key].zoom);
              }}
              className={`px-2.5 py-1 rounded border ${
                focus === key ? "bg-zinc-100 text-zinc-900 border-white" : "bg-zinc-800 border-zinc-700"
              }`}
            >
              {FOCUS_PRESETS[key].label}
            </button>
          ))}
          <span className="text-zinc-400 ml-3 mr-1">Zoom:</span>
          {[1, 2, 4].map((z) => (
            <button
              key={z}
              onClick={() => setZoom(z)}
              className={`px-2 py-1 rounded border ${
                zoom === z ? "bg-zinc-100 text-zinc-900 border-white" : "bg-zinc-800 border-zinc-700"
              }`}
            >
              {z}×
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}
