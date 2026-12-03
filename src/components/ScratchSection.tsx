"use client";

import React, { useCallback, useEffect, useState } from "react";
import ScratchMaskCanvas from "./ScratchMaskCanvas";
import { SITE_CONFIG } from "@/config/customize";

function drawMiniHeart(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  rot = 0
) {
  ctx.save();
  ctx.translate(x, y);
  if (rot !== 0) ctx.rotate(rot);
  ctx.beginPath();
  const topY = -(0.38 * size);
  const botY = 0.42 * size;
  const dipY = -(0.12 * size);
  const halfW = 0.52 * size;
  ctx.moveTo(0, botY);
  ctx.bezierCurveTo(-(0.9 * halfW), 0.3 * botY, -(1.05 * halfW), topY + 0.12 * size, -(0.52 * halfW), topY);
  ctx.bezierCurveTo(-(0.22 * halfW), topY, 0, dipY - 0.05 * size, 0, dipY);
  ctx.bezierCurveTo(0, dipY - 0.05 * size, 0.22 * halfW, topY, 0.52 * halfW, topY);
  ctx.bezierCurveTo(1.05 * halfW, topY + 0.12 * size, 0.9 * halfW, 0.3 * botY, 0, botY);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export default function ScratchSection() {
  const [fontsReady, setFontsReady] = useState(false);
  const cfg = SITE_CONFIG.section6Scratch;

  useEffect(() => {
    if (typeof document !== "undefined" && document.fonts) {
      Promise.all([
        document.fonts.load("36px 'Aesthetic Script'"),
        document.fonts.load("36px 'Aesthetic'"),
        document.fonts.load("72px 'Maglite'"),
        document.fonts.load("28px 'Elegante Classica'"),
        document.fonts.load("28px 'Elegante'"),
        document.fonts.ready,
      ]).then(() => setFontsReady(true));
    }
  }, []);

  const drawMask = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number) => {
      const cx = w / 2;
      const cy = h / 2;
      ctx.save();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const titleSize = Math.max(48, Math.min(Math.round(0.088 * w), Math.round(0.15 * h), 125));
      const scriptSize = Math.max(22, Math.min(Math.round(0.38 * titleSize), 44));
      const bodySize = Math.max(15, Math.min(Math.round(0.22 * titleSize), 23));

      ctx.font = `normal ${scriptSize}px 'Aesthetic Script', 'Aesthetic', cursive`;
      ctx.fillStyle = "#b5873e";
      if ("letterSpacing" in ctx) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = "0px";

      const topY = cy - 0.98 * titleSize;
      ctx.fillText(cfg.topScript, cx, topY);

      const halfTextW = ctx.measureText(cfg.topScript).width / 2;
      const heartOffset = Math.max(16, Math.round(0.52 * scriptSize));
      const heartSize = Math.max(12, Math.round(0.46 * scriptSize));
      ctx.fillStyle = "#c59a52";
      drawMiniHeart(ctx, cx - halfTextW - heartOffset, topY, heartSize, -0.16);
      drawMiniHeart(ctx, cx + halfTextW + heartOffset, topY, heartSize, 0.16);

      ctx.font = `400 ${titleSize}px 'Maglite', Georgia, serif`;
      ctx.fillStyle = "#18120c";
      if ("letterSpacing" in ctx) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = "-0.5px";
      ctx.fillText(cfg.mainTitle, cx, cy);

      const lineY = cy + 0.85 * titleSize;
      const lineHalfW = Math.max(50, Math.min(0.22 * w, 160));
      ctx.strokeStyle = "rgba(175, 138, 78, 0.45)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(cx - lineHalfW - 18, lineY);
      ctx.lineTo(cx - 18, lineY);
      ctx.moveTo(cx + 18, lineY);
      ctx.lineTo(cx + lineHalfW + 18, lineY);
      ctx.stroke();

      ctx.fillStyle = "#c59a52";
      ctx.font = `${Math.max(12, Math.round(0.15 * titleSize))}px Georgia, serif`;
      if ("letterSpacing" in ctx) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = "0px";
      ctx.fillText("♦", cx, lineY);

      ctx.font = `normal 400 ${bodySize}px 'Elegante Classica', 'Elegante', Georgia, serif`;
      ctx.fillStyle = "#5c4935";
      if ("letterSpacing" in ctx) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = "0.6px";
      const textY = lineY + Math.max(34, 0.38 * titleSize);
      if (w < 600) {
        cfg.bottomMobileLines.forEach((line, idx) => {
          ctx.fillText(line, cx, textY + idx * 1.45 * bodySize);
        });
      } else {
        ctx.fillText(cfg.bottomDesktop, cx, textY);
      }
      ctx.restore();
    },
    [cfg]
  );

  return (
    <div className="relative w-full h-full min-h-[100dvh] overflow-hidden select-none bg-[#faf7f2]">
      <span
        aria-hidden="true"
        className="sr-only select-none pointer-events-none opacity-0 fixed -top-9999 left-0"
        style={{ fontFamily: "'Aesthetic Script', cursive" }}
      >
        {cfg.topScript}
      </span>
      <span
        aria-hidden="true"
        className="sr-only select-none pointer-events-none opacity-0 fixed -top-9999 left-0"
        style={{ fontFamily: "'Maglite', serif" }}
      >
        {cfg.mainTitle}
      </span>
      <span
        aria-hidden="true"
        className="sr-only select-none pointer-events-none opacity-0 fixed -top-9999 left-0"
        style={{ fontFamily: "'Elegante Classica', serif" }}
      >
        {cfg.bottomDesktop}
      </span>
      <img
        src={cfg.backgroundImage}
        alt={`Birthday Girl ${SITE_CONFIG.person.name}`}
        className="absolute inset-0 w-full h-full object-cover object-[center_20%]"
      />
      <ScratchMaskCanvas
        maskColor={[252, 250, 248]}
        brushSize={140}
        lifetime={900}
        onDrawMask={drawMask}
      />
      <span className="sr-only">{fontsReady ? "fonts-ready" : "fonts-loading"}</span>
    </div>
  );
}
