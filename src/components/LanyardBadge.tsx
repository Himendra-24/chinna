"use client";

import React, { useEffect, useRef, useState } from "react";
import { RotateCw } from "lucide-react";

const CONDENSED_FONT = '"Oswald", "Bebas Neue", "Arial Narrow", Impact, sans-serif';

interface Particle {
  x: number;
  y: number;
  px: number;
  py: number;
  w: number;
}

function stepVerlet(particles: Particle[], dt: number, gravity: number, damping: number) {
  for (const p of particles) {
    if (!p.w) continue;
    const vx = (p.x - p.px) * damping;
    const vy = (p.y - p.py) * damping;
    p.px = p.x;
    p.py = p.y;
    p.x += vx;
    p.y += vy + gravity * dt * dt;
  }
}

function solveConstraints(
  particles: Particle[],
  links: [number, number, number][],
  iterations: number
) {
  for (let it = 0; it < iterations; it++) {
    for (const [i, j, rest] of links) {
      const a = particles[i];
      const b = particles[j];
      const invMass = a.w + b.w;
      if (!invMass) continue;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy) || 1e-6;
      const diff = (dist - rest) / (dist * invMass);
      a.x += dx * diff * a.w;
      a.y += dy * diff * a.w;
      b.x -= dx * diff * b.w;
      b.y -= dy * diff * b.w;
    }
  }
}

function drawStrapMandala(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.lineWidth = Math.max(0.8, 0.018 * radius);
  for (const frac of [1, 0.9, 0.62, 0.26]) {
    ctx.beginPath();
    ctx.arc(0, 0, radius * frac, 0, Math.PI * 2);
    ctx.stroke();
  }
  for (let i = 0; i < 16; i++) {
    ctx.save();
    ctx.rotate((i / 16) * Math.PI * 2);
    ctx.beginPath();
    ctx.ellipse(0, -0.76 * radius, 0.07 * radius, 0.13 * radius, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.rotate(Math.PI / 16);
    ctx.beginPath();
    ctx.arc(0, -0.95 * radius, 0.018 * radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  for (let i = 0; i < 8; i++) {
    ctx.save();
    ctx.rotate((i / 8) * Math.PI * 2);
    ctx.beginPath();
    ctx.moveTo(0, -0.26 * radius);
    ctx.bezierCurveTo(0.12 * radius, -0.4 * radius, 0.1 * radius, -0.52 * radius, 0, -0.6 * radius);
    ctx.bezierCurveTo(-0.1 * radius, -0.52 * radius, -0.12 * radius, -0.4 * radius, 0, -0.26 * radius);
    ctx.stroke();
    ctx.restore();
  }
  ctx.beginPath();
  ctx.arc(0, 0, 0.07 * radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function makeStrapCanvas(
  length: number,
  width: number,
  dpr: number,
  opts: { color: string; ink: string; text: string; label: string; plain?: boolean }
) {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(width * dpr));
  c.height = Math.max(1, Math.round(length * dpr));
  const ctx = c.getContext("2d")!;
  ctx.setTransform(0, dpr, -dpr, 0, c.width, 0);
  ctx.fillStyle = opts.color;
  ctx.fillRect(0, 0, length, width);
  ctx.strokeStyle = ctx.fillStyle = opts.ink;

  if (!opts.plain) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, length, width);
    ctx.clip();
    ctx.textBaseline = "middle";
    const scriptFont = `400 ${Math.round(0.5 * width)}px "Segoe Script", "Brush Script MT", "Snell Roundhand", cursive`;
    const labelFont = `700 ${Math.round(0.36 * width)}px ${CONDENSED_FONT}`;
    ctx.font = scriptFont;
    const textW = ctx.measureText(opts.text).width;
    ctx.font = labelFont;
    const labelW = ctx.measureText(opts.label).width;
    const gap = 0.6 * width;
    let cursor = 0.4 * width;
    let sign = 1;
    while (cursor < length) {
      ctx.globalAlpha = 0.55;
      drawStrapMandala(ctx, cursor + 1.3 * width, width * (0.5 + 0.28 * sign), 1.35 * width);
      cursor += 2.8 * width;
      ctx.globalAlpha = 0.95;
      ctx.font = scriptFont;
      ctx.fillText(opts.text, cursor, 0.52 * width);
      cursor += textW + gap;
      if (opts.label) {
        ctx.font = labelFont;
        ctx.fillText(`-  ${opts.label}  -`, cursor, 0.53 * width);
        cursor += labelW + ctx.measureText("-    -").width + gap;
      }
      sign = -sign;
    }
    ctx.restore();
  }

  ctx.globalAlpha = 0.35;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, 1.5);
  ctx.lineTo(length, 1.5);
  ctx.moveTo(0, width - 1.5);
  ctx.lineTo(length, width - 1.5);
  ctx.stroke();
  return c;
}

export function Ornament({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  const rays = Array.from({ length: 16 }, (_, idx) => 22.5 * idx);
  return (
    <svg
      viewBox="-100 -100 200 200"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      className={className}
      style={style}
      aria-hidden="true"
    >
      <circle r={96} />
      <circle r={86} />
      <circle r={60} />
      <circle r={25} />
      {rays.map((deg) => (
        <ellipse key={deg} cx={0} cy={-73} rx={6.5} ry={12} transform={`rotate(${deg})`} />
      ))}
      {rays.map((deg) => (
        <circle
          key={`d${deg}`}
          cx={0}
          cy={-91}
          r={1.8}
          fill="currentColor"
          transform={`rotate(${deg + 11.25})`}
        />
      ))}
      {rays.slice(0, 8).map((_, idx) => (
        <path
          key={`p${idx}`}
          d="M0 -25 C 12 -38, 10 -50, 0 -58 C -10 -50, -12 -38, 0 -25"
          transform={`rotate(${45 * idx})`}
        />
      ))}
      <circle r={6} fill="currentColor" />
    </svg>
  );
}

export function BirthdayCake({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 100 120"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      className={className}
      style={style}
      aria-hidden="true"
    >
      <line x1={32} y1={36} x2={32} y2={48} />
      <path d="M32 23 C30 27, 30 30, 32 33 C34 30, 34 27, 32 23 Z" fill="currentColor" opacity={0.75} />
      <circle cx={32} cy={28} r={1.2} fill="currentColor" />
      <line x1={50} y1={30} x2={50} y2={48} />
      <path d="M50 15 C48 20, 48 24, 50 27 C52 24, 52 20, 50 15 Z" fill="currentColor" opacity={0.85} />
      <circle cx={50} cy={21} r={1.5} fill="currentColor" />
      <path d="M50 7 L51 10 L54 11 L51 12 L50 15 L49 12 L46 11 L49 10 Z" fill="currentColor" opacity={0.6} />
      <line x1={68} y1={36} x2={68} y2={48} />
      <path d="M68 23 C66 27, 66 30, 68 33 C70 30, 70 27, 68 23 Z" fill="currentColor" opacity={0.75} />
      <circle cx={68} cy={28} r={1.2} fill="currentColor" />
      <rect x={24} y={48} width={52} height={26} rx={3} />
      <path d="M24 55 Q30 59 37 55 Q44 59 50 55 Q57 59 63 55 Q70 59 76 55" />
      <circle cx={37} cy={64} r={1.3} fill="currentColor" opacity={0.7} />
      <circle cx={50} cy={64} r={1.5} fill="currentColor" opacity={0.8} />
      <circle cx={63} cy={64} r={1.3} fill="currentColor" opacity={0.7} />
      <rect x={12} y={74} width={76} height={34} rx={3.5} />
      <path d="M12 83 Q18 88 25 83 Q31 88 38 83 Q44 88 50 83 Q56 88 63 83 Q69 88 75 83 Q82 88 88 83" />
      <circle cx={25} cy={95} r={1.4} fill="currentColor" opacity={0.6} />
      <circle cx={38} cy={95} r={1.4} fill="currentColor" opacity={0.7} />
      <circle cx={50} cy={95} r={1.6} fill="currentColor" opacity={0.8} />
      <circle cx={63} cy={95} r={1.4} fill="currentColor" opacity={0.7} />
      <circle cx={75} cy={95} r={1.4} fill="currentColor" opacity={0.6} />
      <path d="M6 108 L94 108" strokeWidth={1.8} />
      <path d="M36 108 L34 116 L66 116 L64 108" />
      <path d="M8 32 L9 35 L12 36 L9 37 L8 40 L7 37 L4 36 L7 35 Z" fill="currentColor" opacity={0.45} />
      <path d="M92 44 L93 47 L96 48 L93 49 L92 52 L91 49 L88 48 L91 47 Z" fill="currentColor" opacity={0.45} />
    </svg>
  );
}

export default function LanyardBadge({
  front,
  back,
  title = "Happy Birthday",
  subtitle = "Special Birthday Edition",
  name = "Chinna",
  role = "Birthday Girl · VIP",
  photoUrl = "/ref/girl.jpg",
  strapText = "happy birthday chinna",
  strapLabel = "VIP PASS",
  strapColor = "#141312",
  inkColor = "#b59a6c",
  cardColor = "#e8dfcc",
  flipButton = true,
  cardWidth = 240,
  height = "100svh",
  className = "",
}: {
  front?: React.ReactNode;
  back?: React.ReactNode;
  title?: string;
  subtitle?: string;
  name?: string;
  role?: string;
  photoUrl?: string;
  strapText?: string;
  strapLabel?: string;
  strapColor?: string;
  inkColor?: string;
  cardColor?: string;
  flipButton?: boolean;
  cardWidth?: number;
  height?: string;
  className?: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const holderRef = useRef<HTMLDivElement>(null);
  const cardFlipRef = useRef<HTMLDivElement>(null);

  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const toggleFlipRef = useRef<() => void>(() => {});
  const [flipped, setFlipped] = useState(false);
  const flippedRef = useRef(flipped);
  flippedRef.current = flipped;

  const cardHeight = Math.round(1.5 * cardWidth);
  const ringRadius = Math.max(7, Math.round(0.036 * cardWidth));
  const clipHeight = Math.round(0.1 * cardWidth);

  const strapOptsRef = useRef({ strapText, strapLabel, strapColor, inkColor });
  strapOptsRef.current = { strapText, strapLabel, strapColor, inkColor };
  const strapKey = [strapText, strapLabel, strapColor, inkColor].join("|");

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const holder = holderRef.current;
    const cardFlip = cardFlipRef.current;
    const ctx = canvas?.getContext("2d");
    if (!section || !canvas || !holder || !cardFlip || !ctx) return;

    const strapWidth = Math.max(14, Math.round(0.1 * cardWidth));
    const neckLen = 2.2 * strapWidth;
    const cardOffset = 2 * ringRadius + clipHeight + 0.55 * cardHeight;

    let particles: Particle[] = [];
    let links: [number, number, number][] = [];
    let leftIds: number[] = [];
    let rightIds: number[] = [];
    let neckIds: number[] = [];
    let knotIdx = 0;
    let cardAnchorIdx = 0;
    let cardBottomIdx = 0;
    let segRest = 1;
    let dpr = 1;
    let cw = 1;
    let ch = 1;
    let mainStrapCanvas: HTMLCanvasElement | null = null;
    let neckStrapCanvas: HTMLCanvasElement | null = null;

    const spin = { a: flippedRef.current ? Math.PI : 0, v: 0 };
    let targetAngle = spin.a;

    const addParticle = (x: number, y: number, w: number) => {
      particles.push({ x, y, px: x, py: y, w });
      return particles.length - 1;
    };

    const makeChain = (startIdx: number, endIdx: number, count: number, stretch: number) => {
      const a = particles[startIdx];
      const b = particles[endIdx];
      const rest = (Math.hypot(b.x - a.x, b.y - a.y) * stretch) / count;
      const ids = [startIdx];
      for (let i = 1; i < count; i++) {
        ids.push(
          addParticle(
            a.x + ((b.x - a.x) * i) / count,
            a.y + ((b.y - a.y) * i) / count,
            1
          )
        );
      }
      ids.push(endIdx);
      for (let i = 0; i < count; i++) {
        links.push([ids[i], ids[i + 1], rest]);
      }
      return { ids, rest };
    };

    const DT = 1 / 120;
    const GRAVITY = 2400;
    const SOLVER_ITERS = 18;

    const setup = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = Math.max(1, section.clientWidth);
      ch = Math.max(1, section.clientHeight);
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);

      particles = [];
      links = [];

      const midX = cw / 2;
      const anchorOffset = Math.min(0.16 * cw, 0.55 * cardWidth);
      const topY = -(2 * strapWidth);
      const knotY = Math.max(
        0.16 * ch,
        Math.min(0.42 * ch, ch - (neckLen + 2 * ringRadius + clipHeight + cardHeight) - 28)
      );

      knotIdx = addParticle(midX, knotY, 1.4);
      const leftChain = makeChain(addParticle(midX - anchorOffset, topY, 0), knotIdx, 14, 1.03);
      const rightChain = makeChain(addParticle(midX + anchorOffset, topY, 0), knotIdx, 14, 1.03);
      cardAnchorIdx = addParticle(midX, knotY + neckLen, 0.8);
      const neckChain = makeChain(knotIdx, cardAnchorIdx, 3, 1);
      cardBottomIdx = addParticle(midX, knotY + neckLen + cardOffset, 0.25);
      links.push([cardAnchorIdx, cardBottomIdx, cardOffset]);

      leftIds = leftChain.ids;
      rightIds = rightChain.ids;
      neckIds = neckChain.ids;
      segRest = leftChain.rest;

      const sOpts = strapOptsRef.current;
      const styleOpts = {
        color: sOpts.strapColor,
        ink: sOpts.inkColor,
        text: sOpts.strapText,
        label: sOpts.strapLabel,
      };
      mainStrapCanvas = makeStrapCanvas(14 * segRest + 4, strapWidth, dpr, styleOpts);
      neckStrapCanvas = makeStrapCanvas(neckLen + 4, 0.8 * strapWidth, dpr, {
        ...styleOpts,
        plain: true,
      });

      if (reducedMotion) {
        for (let i = 0; i < 900; i++) {
          stepVerlet(particles, DT, GRAVITY, 0.98);
          solveConstraints(particles, links, SOLVER_ITERS);
        }
      } else {
        particles[cardBottomIdx].x += 0.55 * cardWidth;
        particles[cardBottomIdx].px = particles[cardBottomIdx].x - 2;
        spin.v = 5;
      }
    };

    const drawStrip = (
      ids: number[],
      img: HTMLCanvasElement,
      segLen: number,
      sideSign: number
    ) => {
      const imgW = img.width;
      for (let i = 0; i < ids.length - 1; i++) {
        const a = particles[ids[i]];
        const b = particles[ids[i + 1]];
        const dx = (b.x - a.x) * dpr;
        const dy = (b.y - a.y) * dpr;
        const len = Math.hypot(dx, dy) || 1e-6;
        const ux = dx / len;
        const uy = dy / len;
        const sy = i * segLen * dpr;
        const sh = segLen * dpr;
        const scaleY = len / sh;
        ctx.setTransform(
          uy,
          -ux,
          ux * scaleY,
          uy * scaleY,
          a.x * dpr - (uy * imgW) / 2 - ux * scaleY * sy,
          a.y * dpr + (ux * imgW) / 2 - uy * scaleY * sy
        );
        const sliceH = Math.min(sh + 1.5, img.height - sy);
        if (sliceH > 0) {
          ctx.drawImage(img, 0, sy, imgW, sliceH, 0, sy, imgW, sliceH);
        }
        ctx.fillStyle = `rgba(0,0,0,${(0.22 * (1 - Math.max(0, uy * sideSign))).toFixed(3)})`;
        ctx.fillRect(0, sy, imgW, sh + 1);
      }
    };

    const renderCanvas = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!mainStrapCanvas || !neckStrapCanvas) return;

      ctx.imageSmoothingEnabled = true;
      drawStrip(leftIds, mainStrapCanvas, segRest, -1);
      drawStrip(rightIds, mainStrapCanvas, segRest, 1);
      drawStrip(neckIds, neckStrapCanvas, neckLen / 3, 0);

      const knot = particles[knotIdx];
      const anchor = particles[cardAnchorIdx];
      const ang = Math.atan2(anchor.x - knot.x, anchor.y - knot.y);
      const unit = strapWidth / 20;

      ctx.setTransform(dpr, 0, 0, dpr, knot.x * dpr, knot.y * dpr);
      ctx.rotate(-ang);
      ctx.shadowColor = "rgba(0,0,0,0.3)";
      ctx.shadowBlur = 6 * dpr;
      ctx.shadowOffsetY = 2 * dpr;
      ctx.fill();
      ctx.beginPath();
      ctx.roundRect(-11 * unit, unit, 22 * unit, 15 * unit, [2 * unit, 2 * unit, 6 * unit, 6 * unit]);
      ctx.fill();
      ctx.shadowColor = "transparent";
      ctx.fillStyle = "rgba(40,36,30,0.55)";
      ctx.fillRect(-10 * unit, -9 * unit, 20 * unit, 2.2 * unit);
      ctx.fillRect(-5 * unit, 6 * unit, 10 * unit, 3 * unit);
      ctx.strokeStyle = "rgba(255,255,255,0.6)";
      ctx.lineWidth = 0.8 * unit;
      ctx.beginPath();
      ctx.moveTo(-13 * unit, -12.5 * unit);
      ctx.lineTo(13 * unit, -12.5 * unit);
      ctx.stroke();

      ctx.setTransform(dpr, 0, 0, dpr, anchor.x * dpr, (anchor.y + 0.8 * ringRadius) * dpr);
      ctx.lineWidth = Math.max(2.5, 0.38 * ringRadius);
      const ringGrad = ctx.createLinearGradient(-ringRadius, -ringRadius, ringRadius, ringRadius);
      ringGrad.addColorStop(0, "#f4efe4");
      ringGrad.addColorStop(0.45, "#b9b0a0");
      ringGrad.addColorStop(0.55, "#8f8778");
      ringGrad.addColorStop(1, "#ece6da");
      ctx.strokeStyle = ringGrad;
      ctx.beginPath();
      ctx.arc(0, 0, ringRadius, 0, Math.PI * 2);
      ctx.stroke();
    };

    const syncDOM = () => {
      const anchor = particles[cardAnchorIdx];
      const bottom = particles[cardBottomIdx];
      const tilt = Math.atan2(bottom.x - anchor.x, bottom.y - anchor.y);
      holder.style.transform = `translate3d(${(anchor.x - cardWidth / 2).toFixed(2)}px,${(anchor.y + ringRadius).toFixed(2)}px,0) rotate(${(-tilt).toFixed(4)}rad)`;
      cardFlip.style.transform = `perspective(1100px) rotateY(${spin.a.toFixed(4)}rad)`;
      const turn = 1 - Math.abs(Math.cos(spin.a));
      cardFlip.style.setProperty("--lyd-dim", (0.5 * turn).toFixed(3));
      cardFlip.style.setProperty(
        "--lyd-shine",
        `${(50 + 70 * Math.sin(spin.a) + 90 * tilt).toFixed(1)}%`
      );
    };

    let dragState: {
      id: number;
      ox: number;
      oy: number;
      tx: number;
      ty: number;
      sx: number;
      sy: number;
      moved: boolean;
    } | null = null;

    const getLocalPt = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      return [e.clientX - rect.left, e.clientY - rect.top];
    };

    const flipCard = () => {
      targetAngle = targetAngle === 0 ? Math.PI : 0;
      setFlipped(targetAngle !== 0);
    };
    toggleFlipRef.current = flipCard;

    const onDown = (e: PointerEvent) => {
      if (e.button > 0) return;
      const [px, py] = getLocalPt(e);
      const anchor = particles[cardAnchorIdx];
      dragState = {
        id: e.pointerId,
        ox: anchor.x - px,
        oy: anchor.y - py,
        tx: anchor.x,
        ty: anchor.y,
        sx: px,
        sy: py,
        moved: false,
      };
      particles[cardAnchorIdx].w = 0;
      holder.setPointerCapture(e.pointerId);
      holder.style.cursor = "grabbing";
    };

    const onMove = (e: PointerEvent) => {
      if (!dragState || e.pointerId !== dragState.id) return;
      const [px, py] = getLocalPt(e);
      dragState.tx = px + dragState.ox;
      dragState.ty = py + dragState.oy;
      if (Math.hypot(px - dragState.sx, py - dragState.sy) > 5) {
        dragState.moved = true;
      }
    };

    const onUp = (e: PointerEvent) => {
      if (!dragState || e.pointerId !== dragState.id) return;
      if (!dragState.moved) flipCard();
      dragState = null;
      particles[cardAnchorIdx].w = 0.8;
      holder.style.cursor = "grab";
    };

    holder.addEventListener("pointerdown", onDown);
    holder.addEventListener("pointermove", onMove);
    holder.addEventListener("pointerup", onUp);
    holder.addEventListener("pointercancel", onUp);

    let rafId = 0;
    let accum = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const loop = (now: number) => {
      accum += Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      let steps = 0;
      while (accum >= DT && steps < 8) {
        accum -= DT;
        steps++;
        elapsed += DT;
        if (dragState) {
          const anchor = particles[cardAnchorIdx];
          anchor.px = anchor.x;
          anchor.py = anchor.y;
          anchor.x += (dragState.tx - anchor.x) * 0.35;
          anchor.y += (dragState.ty - anchor.y) * 0.35;
        }
        const bottom = particles[cardBottomIdx];
        if (!reducedMotion && !dragState) {
          bottom.x += (22 * Math.sin(0.7 * elapsed) + 12 * Math.sin(1.9 * elapsed)) * DT * DT;
        }
        stepVerlet(particles, DT, GRAVITY, 0.992);
        solveConstraints(particles, links, SOLVER_ITERS);
        const vx = (bottom.x - bottom.px) / DT;
        const torque = 0.03 * vx + (reducedMotion ? 0 : 0.6 * Math.sin(0.5 * elapsed));
        spin.v += (-18 * (spin.a - targetAngle) - 3.2 * spin.v + torque) * DT;
        spin.a += spin.v * DT;
      }
      renderCanvas();
      syncDOM();
      rafId = requestAnimationFrame(loop);
    };

    setup();
    renderCanvas();
    syncDOM();
    rafId = requestAnimationFrame(loop);

    const resizeObs = new ResizeObserver(() => {
      if (Math.abs(section.clientWidth - cw) >= 1 || Math.abs(section.clientHeight - ch) >= 1) {
        setup();
        renderCanvas();
        syncDOM();
      }
    });
    resizeObs.observe(section);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObs.disconnect();
      holder.removeEventListener("pointerdown", onDown);
      holder.removeEventListener("pointermove", onMove);
      holder.removeEventListener("pointerup", onUp);
      holder.removeEventListener("pointercancel", onUp);
    };
  }, [reducedMotion, cardWidth, cardHeight, ringRadius, clipHeight, strapKey]);

  const faceStyle: React.CSSProperties = {
    position: "absolute",
    inset: 0,
    borderRadius: 0.06 * cardWidth,
    overflow: "hidden",
    backfaceVisibility: "hidden",
    WebkitBackfaceVisibility: "hidden",
    boxShadow: "0 18px 40px -12px rgba(0,0,0,0.45), 0 2px 6px rgba(0,0,0,0.2)",
  };

  const shineOverlay = (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        background:
          "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.28) 50%, transparent 65%) var(--lyd-shine, 50%) 0 / 250% 100% no-repeat, rgba(0,0,0,var(--lyd-dim, 0))",
      }}
    />
  );

  const punchSlot = (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        top: 0.05 * cardWidth,
        left: "50%",
        width: 0.2 * cardWidth,
        height: 0.035 * cardWidth,
        transform: "translateX(-50%)",
        borderRadius: 999,
        background: "rgba(0,0,0,0.28)",
        boxShadow: "inset 0 1px 2px rgba(0,0,0,0.5)",
      }}
    />
  );

  const scale = cardWidth / 240;

  const defaultFront = (
    <div className="relative h-full w-full" style={{ background: cardColor, color: inkColor }}>
      <Ornament
        className="absolute"
        style={{ width: 300 * scale, right: -130 * scale, top: 100 * scale, maxWidth: "none" }}
      />
      <Ornament
        className="absolute"
        style={{
          width: 210 * scale,
          left: -40 * scale,
          bottom: -70 * scale,
          maxWidth: "none",
          opacity: 0.8,
        }}
      />
      <BirthdayCake
        className="absolute"
        style={{
          width: 66 * scale,
          height: 80 * scale,
          left: 22 * scale,
          top: 126 * scale,
          maxWidth: "none",
        }}
      />
      <div className="absolute" style={{ left: 22 * scale, top: 34 * scale, right: 22 * scale }}>
        <div
          style={{
            fontFamily: CONDENSED_FONT,
            fontWeight: 700,
            fontSize: 23 * scale,
            lineHeight: 1.05,
            textTransform: "uppercase",
            letterSpacing: "0.01em",
          }}
        >
          <div>{title}</div>
          {name && (
            <div style={{ color: strapColor, marginTop: 2 * scale }}>{name}</div>
          )}
        </div>
        <div
          style={{
            fontSize: 6.5 * scale,
            marginTop: 6 * scale,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            opacity: 0.85,
          }}
        >
          {subtitle}
        </div>
      </div>
    </div>
  );

  const defaultBack = (
    <div className="relative h-full w-full" style={{ background: cardColor }}>
      <Ornament
        className="absolute"
        style={{
          width: 150 * scale,
          right: -30 * scale,
          top: 30 * scale,
          color: inkColor,
          opacity: 0.6,
          maxWidth: "none",
        }}
      />
      <div className="absolute" style={{ left: 22 * scale, top: 70 * scale, color: strapColor }}>
        <Ornament style={{ width: 26 * scale, color: inkColor }} />
        <div
          style={{
            width: 16 * scale,
            height: 2 * scale,
            background: strapColor,
            margin: `${14 * scale}px 0 ${8 * scale}px`,
          }}
        />
        <div
          style={{
            fontFamily: CONDENSED_FONT,
            fontWeight: 700,
            fontSize: 17 * scale,
            lineHeight: 1.05,
            textTransform: "uppercase",
          }}
        >
          {name}
        </div>
        <div
          style={{
            fontSize: 7 * scale,
            marginTop: 3 * scale,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            opacity: 0.7,
          }}
        >
          {role}
        </div>
      </div>
      <div
        className="absolute overflow-hidden"
        style={{
          left: 0,
          right: 0,
          bottom: 0,
          height: "44%",
          background: strapColor,
          borderTopLeftRadius: 40 * scale,
          boxShadow: `0 -2px 0 0 ${inkColor}40`,
        }}
      >
        <img
          src={photoUrl}
          alt={name}
          className="w-full h-full object-cover object-[center_12%]"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            borderTopLeftRadius: 40 * scale,
            borderTop: `${2 * scale}px solid ${inkColor}`,
            background: "linear-gradient(to top, rgba(0,0,0,0.35) 0%, transparent 60%)",
          }}
        />
      </div>
    </div>
  );

  return (
    <section
      ref={sectionRef}
      className={`relative w-full overflow-hidden select-none ${className}`}
      style={{ height }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          maxWidth: "none",
          display: "block",
          pointerEvents: "none",
        }}
      />
      <div
        ref={holderRef}
        role="button"
        tabIndex={0}
        aria-label="Badge. Drag to swing, press to flip."
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleFlipRef.current();
          }
        }}
        aria-pressed={flipped}
        className="absolute left-0 top-0 outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        style={{
          width: cardWidth,
          height: cardHeight + ringRadius + clipHeight,
          transformOrigin: "50% 0",
          cursor: "grab",
          touchAction: "none",
          willChange: "transform",
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            left: "50%",
            top: 0,
            width: 0.075 * cardWidth,
            height: clipHeight + 0.05 * cardWidth,
            transform: "translateX(-50%)",
            borderRadius: 0.02 * cardWidth,
            background: "linear-gradient(90deg, #f4efe4, #a8a090 50%, #ece6da)",
            boxShadow: "0 1px 3px rgba(0,0,0,0.35)",
            zIndex: 2,
          }}
        />
        <div
          ref={cardFlipRef}
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: ringRadius + 0.6 * clipHeight,
            height: cardHeight,
            transformStyle: "preserve-3d",
          }}
        >
          <div style={faceStyle}>
            {front ?? defaultFront}
            {punchSlot}
            {shineOverlay}
          </div>
          <div style={{ ...faceStyle, transform: "rotateY(180deg)" }}>
            {back ?? defaultBack}
            {punchSlot}
            {shineOverlay}
          </div>
        </div>
      </div>

      {flipButton && (
        <button
          type="button"
          onClick={() => toggleFlipRef.current()}
          aria-pressed={flipped}
          className="absolute right-4 top-4 z-10 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/60 backdrop-blur-md px-4 py-2 text-sm font-medium text-white shadow-lg transition-colors hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        >
          <RotateCw
            className="w-4 h-4 transition-transform duration-500 motion-reduce:transition-none"
            style={{ transform: flipped ? "scaleX(-1)" : "none" }}
          />
          {flipped ? "Show front" : "Show back"}
        </button>
      )}
    </section>
  );
}
