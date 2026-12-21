"use client";

import React, { useEffect, useRef, useState } from "react";

type TimeMode = "day" | "night";
type FocusPreset = "full" | "char-day" | "cat-day" | "night-pair";
type CatAction = "idle" | "blink" | "yawn" | "meow" | "petting";
type CharAction = "idle" | "greeting";

const SCENE_W = 1024;
const SCENE_H = 576;

const FOCUS_PRESETS: Record<
  FocusPreset,
  { label: string; cx: number; cy: number; zoom: number }
> = {
  full: { label: "Full Scene", cx: 512, cy: 288, zoom: 1 },
  "char-day": { label: "Developer (Day)", cx: 495, cy: 256, zoom: 2.3 },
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

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function easeInOutSine(t: number) {
  return -(Math.cos(Math.PI * clamp(t, 0, 1)) - 1) / 2;
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Draws a textured triangle using affine 2D transform + clipping.
 * Enables continuous, seam-free mesh deformation on unified character/cat cutouts.
 */
function drawTexturedTriangle(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  sx0: number, sy0: number, sx1: number, sy1: number, sx2: number, sy2: number,
  dx0: number, dy0: number, dx1: number, dy1: number, dx2: number, dy2: number
) {
  const denom = sx0 * (sy1 - sy2) - sy0 * (sx1 - sx2) + (sx1 * sy2 - sx2 * sy1);
  if (Math.abs(denom) < 1e-5) return;

  ctx.save();
  // Expand clip triangle by 0.7px from centroid to eliminate Canvas2D anti-aliased hairline seams
  const cx = (dx0 + dx1 + dx2) / 3;
  const cy = (dy0 + dy1 + dy2) / 3;
  const ex = (x: number, c: number) => x + (x - c) * 0.08 + Math.sign(x - c) * 0.55;
  ctx.beginPath();
  ctx.moveTo(ex(dx0, cx), ex(dy0, cy));
  ctx.lineTo(ex(dx1, cx), ex(dy1, cy));
  ctx.lineTo(ex(dx2, cx), ex(dy2, cy));
  ctx.closePath();
  ctx.clip();

  const m11 = (dx0 * (sy1 - sy2) - sy0 * (dx1 - dx2) + (dx1 * sy2 - dx2 * sy1)) / denom;
  const m12 = (dy0 * (sy1 - sy2) - sy0 * (dy1 - dy2) + (dy1 * sy2 - dy2 * sy1)) / denom;
  const m21 = (sx0 * (dx1 - dx2) - dx0 * (sx1 - sx2) + (sx1 * dx2 - sx2 * dx1)) / denom;
  const m22 = (sx0 * (dy1 - dy2) - dy0 * (sx1 - sx2) + (sx1 * dy2 - sx2 * dy1)) / denom;
  const tx = (sx0 * (sy1 * dx2 - sy2 * dx1) - sy0 * (sx1 * dx2 - sx2 * dx1) + dx0 * (sx1 * sy2 - sx2 * sy1)) / denom;
  const ty = (sx0 * (sy1 * dy2 - sy2 * dy1) - sy0 * (sx1 * dy2 - sx2 * dy1) + dy0 * (sx1 * sy2 - sx2 * sy1)) / denom;

  ctx.transform(m11, m12, m21, m22, tx, ty);
  ctx.drawImage(img, 0, 0);
  ctx.restore();
}

/**
 * Renders a unified cutout on a continuous deformed grid (cols x rows).
 */
function drawDeformedMesh(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  ox: number, oy: number, w: number, h: number,
  cols: number, rows: number,
  deformVertex: (u: number, v: number) => { dx: number; dy: number }
) {
  const verts: { sx: number; sy: number; dx: number; dy: number }[][] = [];
  for (let r = 0; r <= rows; r++) {
    const v = r / rows;
    const rowArr: { sx: number; sy: number; dx: number; dy: number }[] = [];
    for (let c = 0; c <= cols; c++) {
      const u = c / cols;
      const sx = u * w;
      const sy = v * h;
      const { dx, dy } = deformVertex(u, v);
      rowArr.push({ sx, sy, dx: ox + sx + dx, dy: oy + sy + dy });
    }
    verts.push(rowArr);
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const v00 = verts[r][c];
      const v10 = verts[r][c + 1];
      const v01 = verts[r + 1][c];
      const v11 = verts[r + 1][c + 1];
      drawTexturedTriangle(
        ctx, img,
        v00.sx, v00.sy, v10.sx, v10.sy, v01.sx, v01.sy,
        v00.dx, v00.dy, v10.dx, v10.dy, v01.dx, v01.dy
      );
      drawTexturedTriangle(
        ctx, img,
        v10.sx, v10.sy, v11.sx, v11.sy, v01.sx, v01.sy,
        v10.dx, v10.dy, v11.dx, v11.dy, v01.dx, v01.dy
      );
    }
  }
}

export default function RigTestPage() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [timeMode, setTimeMode] = useState<TimeMode>("day");
  const [zoom, setZoom] = useState<number>(1);
  const [focus, setFocus] = useState<FocusPreset>("full");
  const [showShadows, setShowShadows] = useState<boolean>(true);
  const [restPose, setRestPose] = useState<boolean>(false);
  const [slowMo, setSlowMo] = useState<boolean>(false);
  const [pixelated, setPixelated] = useState<boolean>(false);
  const [loaded, setLoaded] = useState<boolean>(false);
  const [statusLog, setStatusLog] = useState<string>(
    "Unified mesh deformation ready. Hover or click subjects to test."
  );

  const simRef = useRef({
    timeMode: "day" as TimeMode,
    zoom: 1,
    focus: "full" as FocusPreset,
    showShadows: true,
    restPose: false,
    slowMo: false,
    pixelated: false,
    simTime: 0,

    // Developer Day
    charAction: "idle" as CharAction,
    charActionTime: 0,
    charHeadAngle: 0,
    charHeadTarget: 0,
    nextCharHeadAt: 2.0,
    charEyeOpen: 0, // 0 = closed, 1 = subtle natural open
    charHoverLatch: false,

    // Cat Day
    catAction: "idle" as CatAction,
    catActionTime: 0,
    catHeadAngle: 0,
    catHeadTarget: 0,
    nextCatHeadAt: 1.5,
    catTailPhase: 0,
    catTailAmp: 1.0,
    catEyeClosed: 0, // 0 = open, 1 = closed
    catMouthOpen: 0, // 0 = closed, 1 = open
    catHoverLatch: false,
    catPointerActive: false,
    catPointerVel: 0,
    lastPointerX: 0,
    lastPointerY: 0,
    nextCatBlinkAt: 3.0,
    nextCatYawnAt: 10.0,

    // Night Cat
    catNightPeekTimer: 0, // >0 during gradual peek
    catNightEyeOpen: 0,
  });

  useEffect(() => { simRef.current.timeMode = timeMode; }, [timeMode]);
  useEffect(() => { simRef.current.zoom = zoom; }, [zoom]);
  useEffect(() => { simRef.current.focus = focus; }, [focus]);
  useEffect(() => { simRef.current.showShadows = showShadows; }, [showShadows]);
  useEffect(() => { simRef.current.restPose = restPose; }, [restPose]);
  useEffect(() => { simRef.current.slowMo = slowMo; }, [slowMo]);
  useEffect(() => { simRef.current.pixelated = pixelated; }, [pixelated]);

  useEffect(() => {
    let cancelled = false;
    let rafId = 0;

    async function init() {
      const assetPaths = {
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

      let lastReal = performance.now() / 1000;

      const tick = (nowMs: number) => {
        if (cancelled) return;
        const realNow = nowMs / 1000;
        const rawDt = Math.min(0.05, Math.max(0.001, realNow - lastReal));
        lastReal = realNow;

        const s = simRef.current;
        const dt = s.restPose ? 0 : rawDt * (s.slowMo ? 0.35 : 1.0);
        s.simTime += dt;
        const t = s.simTime;

        if (!s.restPose) {
          // --- Developer Day State Machine ---
          if (t >= s.nextCharHeadAt) {
            s.charHeadTarget = (Math.random() - 0.5) * 3.0; // subtle ±1.5 deg
            s.nextCharHeadAt = t + 2.8 + Math.random() * 3.2;
          }
          s.charHeadAngle = lerp(s.charHeadAngle, s.charHeadTarget, dt * 1.6);

          if (s.charAction === "greeting") {
            s.charActionTime += dt;
            // Smooth anticipation -> hold -> recovery (3.2s total)
            if (s.charActionTime < 0.45) {
              s.charEyeOpen = easeInOutSine(s.charActionTime / 0.45);
            } else if (s.charActionTime < 2.55) {
              s.charEyeOpen = 1;
            } else if (s.charActionTime < 3.1) {
              s.charEyeOpen = 1 - easeInOutSine((s.charActionTime - 2.55) / 0.55);
            } else {
              s.charEyeOpen = 0;
              s.charAction = "idle";
            }
          } else {
            s.charEyeOpen = lerp(s.charEyeOpen, 0, dt * 4);
          }

          // --- Cat Day State Machine (mutex: only one action active) ---
          s.catPointerVel = lerp(s.catPointerVel, 0, dt * 4.0);
          if (t >= s.nextCatHeadAt) {
            s.catHeadTarget =
              s.catAction === "petting"
                ? 2.5 + Math.sin(t * 2.5) * 1.5
                : (Math.random() - 0.5) * 5.0; // ±2.5 deg
            s.nextCatHeadAt = t + 1.8 + Math.random() * 2.4;
          }
          s.catHeadAngle = lerp(s.catHeadAngle, s.catHeadTarget, dt * 2.8);

          if (s.catAction === "idle") {
            s.catEyeClosed = lerp(s.catEyeClosed, 0, dt * 8);
            s.catMouthOpen = lerp(s.catMouthOpen, 0, dt * 8);
            s.catTailAmp = lerp(s.catTailAmp, 1.0, dt * 2);

            if (t >= s.nextCatBlinkAt) {
              s.catAction = "blink";
              s.catActionTime = 0;
              s.nextCatBlinkAt = t + 2.8 + Math.random() * 3.8;
            } else if (t >= s.nextCatYawnAt) {
              s.catAction = "yawn";
              s.catActionTime = 0;
              s.nextCatYawnAt = t + 12.0 + Math.random() * 8.0;
            }
          } else if (s.catAction === "blink") {
            s.catActionTime += dt;
            const dur = 0.28;
            s.catEyeClosed = Math.sin(clamp(s.catActionTime / dur, 0, 1) * Math.PI);
            if (s.catActionTime >= dur) {
              s.catEyeClosed = 0;
              s.catAction = "idle";
            }
          } else if (s.catAction === "yawn") {
            s.catActionTime += dt;
            // Anticipation (0..0.35), peak yawn (0.35..1.25), recovery (1.25..1.75)
            const p = s.catActionTime;
            if (p < 0.35) {
              const k = easeInOutSine(p / 0.35);
              s.catEyeClosed = k * 0.9;
              s.catMouthOpen = k * 0.3;
              s.catHeadTarget = -2.5 * k;
            } else if (p < 1.25) {
              const k = easeInOutSine((p - 0.35) / 0.9);
              s.catEyeClosed = 0.95;
              s.catMouthOpen = 0.3 + Math.sin(k * Math.PI) * 0.7;
              s.catHeadTarget = -3.0;
            } else if (p < 1.75) {
              const k = 1 - easeInOutSine((p - 1.25) / 0.5);
              s.catEyeClosed = k * 0.9;
              s.catMouthOpen = k * 0.3;
              s.catHeadTarget = -2.5 * k;
            } else {
              s.catEyeClosed = 0;
              s.catMouthOpen = 0;
              s.catAction = "idle";
            }
          } else if (s.catAction === "meow") {
            s.catActionTime += dt;
            const dur = 0.7;
            const k = Math.sin(clamp(s.catActionTime / dur, 0, 1) * Math.PI);
            s.catMouthOpen = k * 0.85;
            s.catHeadTarget = -2.0 * k;
            if (s.catActionTime >= dur) {
              s.catMouthOpen = 0;
              s.catAction = s.catPointerActive ? "petting" : "idle";
            }
          } else if (s.catAction === "petting") {
            s.catEyeClosed = lerp(s.catEyeClosed, 0.55, dt * 4);
            s.catMouthOpen = lerp(s.catMouthOpen, 0, dt * 8);
            s.catTailAmp = lerp(s.catTailAmp, 1.45, dt * 3);
            if (!s.catPointerActive) {
              s.catAction = "idle";
            }
          }

          s.catTailPhase += dt * (2.0 + (s.catTailAmp - 1.0) * 2.5);

          // --- Night Cat Sleepy Peek ---
          if (s.catNightPeekTimer > 0) {
            s.catNightPeekTimer = Math.max(0, s.catNightPeekTimer - dt);
            const p = 1 - s.catNightPeekTimer / 2.2; // 2.2s smooth open -> look -> close
            s.catNightEyeOpen = Math.sin(clamp(p, 0, 1) * Math.PI);
          } else {
            s.catNightEyeOpen = 0;
          }
        }

        // --- Render ---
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

            if (s.timeMode === "day") {
              ctx.drawImage(imgs.plateDay, 0, 0, SCENE_W, SCENE_H);

              if (s.showShadows) {
                ctx.drawImage(imgs.shadowCharDay, 422, 152, 152, 218);
                ctx.drawImage(imgs.shadowCatDay, 562, 236, 64, 100);
              }

              // 1. Developer Day (Continuous 8x12 Mesh Deformation)
              const breath = s.restPose ? 0 : Math.sin(t * 1.5);
              const headRad = s.restPose ? 0 : (s.charHeadAngle * Math.PI) / 180;
              const neckX = 476 - 422;
              const neckY = 214 - 152;

              drawDeformedMesh(ctx, imgs.charDayCutout, 422, 152, 152, 218, 8, 12, (u, v) => {
                if (s.restPose) return { dx: 0, dy: 0 };
                const lx = u * 152;
                const ly = v * 218;

                // Legs, feet, hands (v > 0.64) remain 100% stationary
                const chestMask = smoothstep(0.64, 0.45, v) * smoothstep(0.22, 0.34, v);
                const breathDy = -breath * 0.85 * chestMask;
                const breathDx = breath * 0.45 * (u - 0.48) * chestMask;

                // Head & neck continuous rotation weighted from neck base (y=62) to crown (y=0)
                const headWeight = smoothstep(66, 36, ly);
                let hdx = 0;
                let hdy = 0;
                if (headWeight > 0.001) {
                  const rx = lx - neckX;
                  const ry = ly - neckY;
                  const cos = Math.cos(headRad * headWeight);
                  const sin = Math.sin(headRad * headWeight);
                  hdx = rx * cos - ry * sin - rx;
                  hdy = rx * sin + ry * cos - ry;
                }

                return { dx: breathDx + hdx, dy: breathDy + hdy };
              });

              // Subtle proportional eyelid reveal for Developer Day (no oversized eyes, no teeth)
              if (!s.restPose && s.charEyeOpen > 0.02) {
                ctx.save();
                ctx.translate(476, 214);
                ctx.rotate(headRad);
                ctx.translate(-476, -214);
                ctx.globalAlpha = s.charEyeOpen * 0.85;
                // Left & right eye sockets in 1024x576 space: (~468, 181) and (~485, 178)
                ctx.fillStyle = "#2b1d14";
                ctx.beginPath();
                ctx.ellipse(468.5, 181.2, 2.4, 1.1 * s.charEyeOpen, -0.15, 0, Math.PI * 2);
                ctx.fill();
                ctx.beginPath();
                ctx.ellipse(484.5, 178.2, 2.1, 1.0 * s.charEyeOpen, -0.15, 0, Math.PI * 2);
                ctx.fill();
                // Tiny warm catchlight
                ctx.fillStyle = "rgba(255, 240, 220, 0.7)";
                ctx.fillRect(468, 180.6, 0.8, 0.8);
                ctx.fillRect(484, 177.6, 0.8, 0.8);
                ctx.restore();
              }

              // 2. Cat Day (Continuous 6x10 Mesh Deformation)
              const catBreath = s.restPose ? 0 : Math.sin(t * 2.0);
              const catHeadRad = s.restPose ? 0 : (s.catHeadAngle * Math.PI) / 180;
              const catNeckX = 598 - 562;
              const catNeckY = 290 - 236;
              const tailWave = s.restPose ? 0 : Math.sin(s.catTailPhase) * 1.8 * s.catTailAmp;

              drawDeformedMesh(ctx, imgs.catDayCutout, 562, 236, 64, 100, 6, 10, (u, v) => {
                if (s.restPose) return { dx: 0, dy: 0 };
                const lx = u * 64;
                const ly = v * 100;

                // Paws stationary (v > 0.78)
                const bodyMask = smoothstep(0.78, 0.60, v) * smoothstep(0.45, 0.56, v);
                const bDy = -catBreath * 0.45 * bodyMask;

                // Unified head + shark costume + dorsal fin rotation
                const headWeight = smoothstep(58, 36, ly);
                let hdx = 0;
                let hdy = 0;
                if (headWeight > 0.001) {
                  const rx = lx - catNeckX;
                  const ry = ly - catNeckY;
                  const cos = Math.cos(catHeadRad * headWeight);
                  const sin = Math.sin(catHeadRad * headWeight);
                  hdx = rx * cos - ry * sin - rx;
                  hdy = rx * sin + ry * cos - ry;
                }

                // Smooth spline-like tail bend on bottom-right (x > 46, y > 72)
                const tailWeight = smoothstep(46, 62, lx) * smoothstep(70, 82, ly);
                const tdx = tailWave * tailWeight;
                const tdy = -Math.abs(tailWave) * 0.35 * tailWeight;

                return { dx: hdx + tdx, dy: bDy + hdy + tdy };
              });

              // Cat Day continuous eyelid & coordinated mouth/jaw overlays
              if (!s.restPose) {
                ctx.save();
                ctx.translate(598, 290);
                ctx.rotate(catHeadRad);
                ctx.translate(-598, -290);

                // Continuous upper-eyelid curtain over original golden eyes (589.5, 279.5) & (605.5, 279.5)
                if (s.catEyeClosed > 0.02) {
                  ctx.fillStyle = "#222024";
                  const lidH = 4.6 * s.catEyeClosed;
                  ctx.fillRect(586.8, 277.0, 5.4, lidH);
                  ctx.fillRect(602.8, 277.0, 5.4, lidH);
                  if (s.catEyeClosed > 0.55) {
                    ctx.strokeStyle = "#111013";
                    ctx.lineWidth = 0.9;
                    ctx.beginPath();
                    ctx.moveTo(587.0, 277.2 + lidH);
                    ctx.quadraticCurveTo(589.5, 278.2 + lidH, 591.9, 277.2 + lidH);
                    ctx.moveTo(603.0, 277.2 + lidH);
                    ctx.quadraticCurveTo(605.5, 278.2 + lidH, 607.9, 277.2 + lidH);
                    ctx.stroke();
                  }
                }

                // Coordinated mouth/jaw aperture for meow & yawn (preserving nose & muzzle)
                if (s.catMouthOpen > 0.02) {
                  ctx.fillStyle = "#b55b62";
                  ctx.beginPath();
                  ctx.ellipse(597.5, 288.5, 2.0 * s.catMouthOpen, 2.3 * s.catMouthOpen, 0, 0, Math.PI * 2);
                  ctx.fill();
                }
                ctx.restore();
              }
            } else {
              // NIGHT MODE
              ctx.drawImage(imgs.plateNight, 0, 0, SCENE_W, SCENE_H);

              if (s.showShadows) {
                ctx.drawImage(imgs.shadowCharNight, 356, 174, 126, 112);
                ctx.drawImage(imgs.shadowCatNight, 412, 236, 66, 46);
              }

              // Sleeper Night: head resting on pillow (x > 64, y < 44) stays stationary!
              // Only chest & blanket mound breathe gently.
              const nBreath = s.restPose ? 0 : Math.sin(t * 1.1);
              drawDeformedMesh(ctx, imgs.charNightCutout, 356, 174, 126, 112, 8, 8, (u, v) => {
                if (s.restPose) return { dx: 0, dy: 0 };
                const lx = u * 126;
                const ly = v * 112;
                const headLock = smoothstep(66, 52, lx); // 0 on head/pillow, 1 on torso/blanket
                const moundMask = smoothstep(0.15, 0.35, v) * smoothstep(0.92, 0.65, v) * smoothstep(0.06, 0.22, u);
                return {
                  dx: nBreath * 0.4 * headLock * moundMask,
                  dy: -nBreath * 0.9 * headLock * moundMask,
                };
              });

              // Cat Night: peaceful breathing + gradual sleepy peek on click
              const cnBreath = s.restPose ? 0 : Math.sin(t * 1.35);
              drawDeformedMesh(ctx, imgs.catNightCutout, 412, 236, 66, 46, 6, 4, (u, v) => {
                if (s.restPose) return { dx: 0, dy: 0 };
                const backMask = smoothstep(0.85, 0.45, v) * smoothstep(0.15, 0.35, u);
                return {
                  dx: cnBreath * 0.25 * backMask,
                  dy: -cnBreath * 0.45 * backMask,
                };
              });

              if (!s.restPose && s.catNightEyeOpen > 0.02) {
                ctx.save();
                ctx.globalAlpha = s.catNightEyeOpen * 0.9;
                // Subtle golden-amber eye peek at (425, 267)
                ctx.fillStyle = "#c8963e";
                ctx.beginPath();
                ctx.ellipse(425.2, 267.0, 1.8, 1.1 * s.catNightEyeOpen, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = "#18161a";
                ctx.fillRect(424.9, 266.3, 0.7, 1.3 * s.catNightEyeOpen);
                ctx.restore();
              }
            }

            ctx.restore();
          }
        }
        rafId = requestAnimationFrame(tick);
      };

      rafId = requestAnimationFrame(tick);
    }

    init().catch((err) => setStatusLog(`Error loading assets: ${err.message}`));
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, []);

  function clientToScene(e: React.MouseEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) / rect.width) * SCENE_W;
    const sy = ((e.clientY - rect.top) / rect.height) * SCENE_H;
    const preset = FOCUS_PRESETS[focus];
    const activeZoom = focus === "full" ? zoom : Math.max(zoom, preset.zoom);
    return {
      x: (sx - SCENE_W / 2) / activeZoom + preset.cx,
      y: (sy - SCENE_H / 2) / activeZoom + preset.cy,
    };
  }

  const handleCanvasMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const s = simRef.current;
    if (s.timeMode !== "day") {
      s.catPointerActive = false;
      return;
    }
    const { x, y } = clientToScene(e);
    const overCat = x >= 562 && x <= 626 && y >= 236 && y <= 336;
    const moved = Math.hypot(x - s.lastPointerX, y - s.lastPointerY);
    s.lastPointerX = x;
    s.lastPointerY = y;

    if (overCat) {
      s.catPointerVel = clamp(s.catPointerVel + moved * 0.15, 0, 5);
      // Only enter petting if pointer is moving (or just entered), preventing static re-triggers
      if (!s.catHoverLatch && s.catAction === "idle") {
        s.catHoverLatch = true;
        s.catPointerActive = true;
        s.catAction = "petting";
        setStatusLog("Cat Day: Gentle petting response.");
      } else if (s.catPointerVel > 0.3) {
        s.catPointerActive = true;
      }
    } else {
      s.catHoverLatch = false;
      s.catPointerActive = false;
    }
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const s = simRef.current;
    const { x, y } = clientToScene(e);
    if (s.timeMode === "day") {
      if (x >= 562 && x <= 626 && y >= 236 && y <= 336) {
        if (s.catAction !== "meow" && s.catAction !== "yawn") {
          s.catAction = "meow";
          s.catActionTime = 0;
          setStatusLog("Cat Day: Meow reaction.");
        }
      } else if (x >= 422 && x <= 574 && y >= 152 && y <= 370) {
        if (s.charAction === "idle") {
          s.charAction = "greeting";
          s.charActionTime = 0;
          setStatusLog("Developer Day: Natural eyelid greeting.");
        }
      }
    } else {
      if (x >= 412 && x <= 478 && y >= 236 && y <= 282) {
        if (s.catNightPeekTimer <= 0) {
          s.catNightPeekTimer = 2.2;
          setStatusLog("Cat Night: Gradual sleepy peek.");
        }
      }
    }
  };

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 p-6 flex flex-col items-center gap-4">
      <div className="w-full max-w-5xl flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold tracking-tight">
            Batch 02 — Unified Mesh Deformation &amp; Procedural Rig QA
          </h1>
          <p className="text-xs text-zinc-400">{loaded ? statusLog : "Loading unified cutouts..."}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <button
            onClick={() => setTimeMode((m) => (m === "day" ? "night" : "day"))}
            className="px-3 py-1.5 rounded bg-amber-500/20 border border-amber-400/40 text-amber-200 hover:bg-amber-500/30"
          >
            Scene: {timeMode.toUpperCase()}
          </button>
          <button
            onClick={() => setRestPose((r) => !r)}
            className={`px-3 py-1.5 rounded border ${
              restPose ? "bg-emerald-500/25 border-emerald-400 text-emerald-200" : "bg-zinc-800 border-zinc-700"
            }`}
          >
            {restPose ? "Rest Pose: ON" : "Rest Pose: OFF"}
          </button>
          <button
            onClick={() => setSlowMo((m) => !m)}
            className={`px-3 py-1.5 rounded border ${
              slowMo ? "bg-sky-500/25 border-sky-400 text-sky-200" : "bg-zinc-800 border-zinc-700"
            }`}
          >
            {slowMo ? "Slow-Mo: 0.35×" : "Speed: 1.0×"}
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
          onMouseMove={handleCanvasMove}
          onMouseLeave={() => {
            simRef.current.catHoverLatch = false;
            simRef.current.catPointerActive = false;
          }}
          onClick={handleCanvasClick}
          className="w-full h-auto block cursor-pointer"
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

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-zinc-400 mr-1">Triggers:</span>
          <button
            onClick={() => {
              setTimeMode("day");
              if (simRef.current.charAction === "idle") {
                simRef.current.charAction = "greeting";
                simRef.current.charActionTime = 0;
              }
            }}
            className="px-2.5 py-1 rounded bg-zinc-800 border border-zinc-700 hover:bg-zinc-700"
          >
            Greet
          </button>
          <button
            onClick={() => {
              setTimeMode("day");
              if (simRef.current.catAction === "idle") {
                simRef.current.catAction = "yawn";
                simRef.current.catActionTime = 0;
              }
            }}
            className="px-2.5 py-1 rounded bg-zinc-800 border border-zinc-700 hover:bg-zinc-700"
          >
            Yawn
          </button>
          <button
            onClick={() => {
              setTimeMode("day");
              if (simRef.current.catAction !== "yawn") {
                simRef.current.catAction = "meow";
                simRef.current.catActionTime = 0;
              }
            }}
            className="px-2.5 py-1 rounded bg-zinc-800 border border-zinc-700 hover:bg-zinc-700"
          >
            Meow
          </button>
          <button
            onClick={() => {
              setTimeMode("night");
              if (simRef.current.catNightPeekTimer <= 0) {
                simRef.current.catNightPeekTimer = 2.2;
              }
            }}
            className="px-2.5 py-1 rounded bg-zinc-800 border border-zinc-700 hover:bg-zinc-700"
          >
            Sleepy Peek
          </button>
        </div>
      </div>
    </main>
  );
}
