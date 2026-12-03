"use client";

import React, { useCallback, useEffect, useRef } from "react";

interface Stamp {
  x: number;
  y: number;
  born: number;
  seed: number;
  rmax: number;
}

export default function ScratchMaskCanvas({
  maskColor = [252, 250, 248],
  brushSize = 128,
  lifetime = 600,
  rStart = 10,
  rVary = 0.45,
  stampStep = 10,
  maxStamps = 200,
  segments = 36,
  wobble = [0.14, 0.08, 0.05],
  gradientInnerRadius = 0.2,
  gradientStops = [0.95, 0.88, 0],
  onDrawMask,
  className,
  style,
}: {
  maskColor?: [number, number, number];
  brushSize?: number;
  lifetime?: number;
  rStart?: number;
  rVary?: number;
  stampStep?: number;
  maxStamps?: number;
  segments?: number;
  wobble?: [number, number, number];
  gradientInnerRadius?: number;
  gradientStops?: [number, number, number];
  onDrawMask?: (ctx: CanvasRenderingContext2D, width: number, height: number) => void;
  className?: string;
  style?: React.CSSProperties;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stampsRef = useRef<Stamp[]>([]);
  const runningRef = useRef(false);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);
  const sizeRef = useRef({ w: 0, h: 0 });
  const drawMaskRef = useRef(onDrawMask);
  drawMaskRef.current = onDrawMask;

  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = parent.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    sizeRef.current = { w, h };
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = `rgb(${maskColor[0]},${maskColor[1]},${maskColor[2]})`;
      ctx.fillRect(0, 0, w, h);
      drawMaskRef.current?.(ctx, w, h);
    }
  }, [maskColor]);

  const drawBrushBlob = useCallback(
    (
      ctx: CanvasRenderingContext2D,
      cx: number,
      cy: number,
      radius: number,
      seed: number,
      alpha: number
    ) => {
      const grad = ctx.createRadialGradient(
        cx,
        cy,
        radius * gradientInnerRadius,
        cx,
        cy,
        radius
      );
      grad.addColorStop(0, `rgba(0,0,0,${gradientStops[0] * alpha})`);
      grad.addColorStop(0.5, `rgba(0,0,0,${gradientStops[1] * alpha})`);
      grad.addColorStop(1, `rgba(0,0,0,${gradientStops[2] * alpha})`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      for (let i = 0; i <= segments; i++) {
        const ang = (i / segments) * Math.PI * 2;
        const factor =
          0.78 +
          wobble[0] * Math.sin(3 * ang + seed) +
          wobble[1] * Math.sin(5 * ang + 2.1 * seed) +
          wobble[2] * Math.sin(7 * ang + 0.7 * seed);
        const px = cx + Math.cos(ang) * radius * factor;
        const py = cy + Math.sin(ang) * radius * factor;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    },
    [segments, wobble, gradientInnerRadius, gradientStops]
  );

  const pushStamp = useCallback(
    (x: number, y: number) => {
      const stamps = stampsRef.current;
      if (stamps.length >= maxStamps) stamps.shift();
      stamps.push({
        x,
        y,
        born: performance.now(),
        seed: Math.random() * Math.PI * 2,
        rmax: brushSize * (1 - rVary + Math.random() * rVary),
      });
    },
    [brushSize, rVary, maxStamps]
  );

  const traceTo = useCallback(
    (x: number, y: number) => {
      const prev = lastPosRef.current;
      if (prev) {
        const dx = x - prev.x;
        const dy = y - prev.y;
        const steps = Math.max(1, Math.ceil(Math.hypot(dx, dy) / stampStep));
        for (let i = 1; i <= steps; i++) {
          pushStamp(prev.x + (dx * i) / steps, prev.y + (dy * i) / steps);
        }
      } else {
        pushStamp(x, y);
      }
      lastPosRef.current = { x, y };
    },
    [pushStamp, stampStep]
  );

  const tick = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { w, h } = sizeRef.current;
    const now = performance.now();
    const stamps = stampsRef.current;

    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = `rgb(${maskColor[0]},${maskColor[1]},${maskColor[2]})`;
    ctx.fillRect(0, 0, w, h);
    drawMaskRef.current?.(ctx, w, h);
    ctx.globalCompositeOperation = "destination-out";

    for (let i = stamps.length - 1; i >= 0; i--) {
      const t = (now - stamps[i].born) / lifetime;
      if (t >= 1) {
        stamps.splice(i, 1);
        continue;
      }
      const ease = 1 - Math.pow(1 - t, 3);
      const radius = rStart + (stamps[i].rmax - rStart) * ease;
      const alpha = 1 - t * t;
      drawBrushBlob(ctx, stamps[i].x, stamps[i].y, radius, stamps[i].seed, alpha);
    }

    if (stamps.length) {
      requestAnimationFrame(tick);
    } else {
      runningRef.current = false;
    }
  }, [drawBrushBlob, maskColor, lifetime, rStart]);

  const startLoop = useCallback(() => {
    if (!runningRef.current) {
      runningRef.current = true;
      requestAnimationFrame(tick);
    }
  }, [tick]);

  useEffect(() => {
    initCanvas();
    window.addEventListener("resize", initCanvas);
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(initCanvas);
    }
    return () => window.removeEventListener("resize", initCanvas);
  }, [initCanvas]);

  const getMousePt = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const getTouchPt = (e: React.TouchEvent<HTMLCanvasElement>) => {
    const touch = e.touches[0];
    if (!touch) return null;
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: touch.clientX - rect.left, y: touch.clientY - rect.top };
  };

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 1,
        cursor: "none",
        ...style,
      }}
      onMouseEnter={(e) => {
        const pt = getMousePt(e);
        lastPosRef.current = pt;
        traceTo(pt.x, pt.y);
        startLoop();
      }}
      onMouseMove={(e) => {
        const pt = getMousePt(e);
        traceTo(pt.x, pt.y);
        startLoop();
      }}
      onMouseLeave={() => {
        lastPosRef.current = null;
      }}
      onTouchStart={(e) => {
        const pt = getTouchPt(e);
        if (pt) {
          lastPosRef.current = pt;
          traceTo(pt.x, pt.y);
          startLoop();
        }
      }}
      onTouchMove={(e) => {
        const pt = getTouchPt(e);
        if (pt) {
          traceTo(pt.x, pt.y);
          startLoop();
        }
      }}
      onTouchEnd={() => {
        lastPosRef.current = null;
      }}
    />
  );
}
