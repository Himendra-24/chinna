"use client";

import React, { useCallback, useEffect, useId, useMemo, useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { cn } from "@/lib/utils";
import { SITE_CONFIG } from "@/config/customize";

const CURVE_PATH =
  "M1 209.434C58.5872 255.935 387.926 325.938 482.583 209.434C600.905 63.8051 525.516 -43.2211 427.332 19.9613C329.149 83.1436 352.902 242.723 515.041 267.302C644.752 286.966 943.56 181.94 995 156.5";

function CurvedPathMarquee({
  children,
  className,
  path,
  pathId,
  preserveAspectRatio = "xMidYMid meet",
  showPath = false,
  width = "100%",
  height = "100%",
  viewBox = "0 0 100 100",
  baseVelocity = 5,
  direction = "normal",
  slowdownOnHover = false,
  slowDownFactor = 0.3,
  slowDownSpringConfig = { damping: 50, stiffness: 400 },
  useScrollVelocity = false,
  scrollAwareDirection = false,
  scrollSpringConfig = { damping: 50, stiffness: 400 },
  repeat = 3,
  draggable = false,
  dragSensitivity = 0.2,
  dragVelocityDecay = 0.96,
  dragAwareDirection = false,
  grabCursor = false,
  enableRollingZIndex = true,
  zIndexBase = 1,
  zIndexRange = 10,
  responsive = false,
}: {
  children: React.ReactNode;
  className?: string;
  path: string;
  pathId?: string;
  preserveAspectRatio?: string;
  showPath?: boolean;
  width?: string | number;
  height?: string | number;
  viewBox?: string;
  baseVelocity?: number;
  direction?: "normal" | "reverse";
  slowdownOnHover?: boolean;
  slowDownFactor?: number;
  slowDownSpringConfig?: { damping: number; stiffness: number };
  useScrollVelocity?: boolean;
  scrollAwareDirection?: boolean;
  scrollSpringConfig?: { damping: number; stiffness: number };
  repeat?: number;
  draggable?: boolean;
  dragSensitivity?: number;
  dragVelocityDecay?: number;
  dragAwareDirection?: boolean;
  grabCursor?: boolean;
  enableRollingZIndex?: boolean;
  zIndexBase?: number;
  zIndexRange?: number;
  responsive?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const offset = useMotionValue(0);

  useEffect(() => {
    if (!responsive) return;
    const [, , vbW, vbH] = viewBox.split(" ").map(Number);
    const targetW = vbW || 100;
    const targetH = vbH || 100;
    const resize = () => {
      const container = containerRef.current;
      const inner = innerRef.current;
      if (!container || !inner) return;
      const cw = container.clientWidth;
      const ch = container.clientHeight;
      const scale = cw / targetW;
      inner.style.width = `${targetW}px`;
      inner.style.height = `${targetH}px`;
      inner.style.transform = `translate(0px, ${(ch - targetH * scale) / 2}px) scale(${scale})`;
      inner.style.transformOrigin = "top left";
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [responsive, viewBox]);

  const items = useMemo(() => {
    const arr = React.Children.toArray(children);
    return arr.flatMap((child, childIndex) =>
      Array.from({ length: repeat }, (_, repeatIndex) => {
        const itemIndex = repeatIndex * arr.length + childIndex;
        return {
          child,
          childIndex,
          repeatIndex,
          itemIndex,
          key: `${childIndex}-${repeatIndex}`,
        };
      })
    );
  }, [children, repeat]);

  const computeZ = useCallback(
    (pct: number) => {
      if (enableRollingZIndex) return Math.floor(zIndexBase + (pct / 100) * zIndexRange);
      return undefined;
    },
    [enableRollingZIndex, zIndexBase, zIndexRange]
  );

  const uid = useId();
  const resolvedPathId = pathId || `marquee-path-${uid.replace(/:/g, "")}`;

  const { scrollY } = useScroll({ container: containerRef });
  const scrollVel = useVelocity(scrollY);
  const smoothScrollVel = useSpring(scrollVel, scrollSpringConfig);

  const hovered = useRef(false);
  const dragging = useRef(false);
  const dragVelocity = useRef(0);
  const dir = useRef(direction === "normal" ? 1 : -1);
  const hoverSpeed = useMotionValue(1);
  const unitVal = useMotionValue(1);
  const smoothHover = useSpring(hoverSpeed, slowDownSpringConfig);
  const scrollFactor = useTransform(
    useScrollVelocity ? smoothScrollVel : unitVal,
    [0, 1000],
    [0, 5],
    { clamp: false }
  );
  const visible = useRef(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        visible.current = entry.isIntersecting;
      },
      { threshold: 0 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useAnimationFrame((_, delta) => {
    if (!visible.current) return;
    if (dragging.current && draggable) {
      offset.set(offset.get() + dragVelocity.current);
      dragVelocity.current *= 0.9;
      if (Math.abs(dragVelocity.current) < 0.01) dragVelocity.current = 0;
      return;
    }
    hoverSpeed.set(hovered.current && slowdownOnHover ? slowDownFactor : 1);
    let step = dir.current * baseVelocity * (delta / 1000) * smoothHover.get();
    if (scrollAwareDirection && !dragging.current) {
      if (scrollFactor.get() < 0) dir.current = -1;
      else if (scrollFactor.get() > 0) dir.current = 1;
    }
    step += dir.current * step * scrollFactor.get();
    if (draggable) {
      step += dragVelocity.current;
      if (dragAwareDirection && Math.abs(dragVelocity.current) > 0.1) {
        dir.current = Math.sign(dragVelocity.current);
      }
      if (!dragging.current && Math.abs(dragVelocity.current) > 0.01) {
        dragVelocity.current *= dragVelocityDecay;
      } else if (!dragging.current) {
        dragVelocity.current = 0;
      }
    }
    offset.set(offset.get() + step);
  });

  const lastPointer = useRef({ x: 0, y: 0 });
  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggable) return;
    e.currentTarget.releasePointerCapture(e.pointerId);
    dragging.current = false;
    if (grabCursor) e.currentTarget.style.cursor = "grab";
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={(e) => {
        if (!draggable) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        if (grabCursor) e.currentTarget.style.cursor = "grabbing";
        dragging.current = true;
        lastPointer.current = { x: e.clientX, y: e.clientY };
        dragVelocity.current = 0;
      }}
      onPointerMove={(e) => {
        if (!draggable || !dragging.current) return;
        const dx = e.clientX - lastPointer.current.x;
        const dy = e.clientY - lastPointer.current.y;
        const dist = Math.hypot(dx, dy);
        dragVelocity.current = (dx > 0 ? dist : -dist) * dragSensitivity;
        lastPointer.current = { x: e.clientX, y: e.clientY };
      }}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      className={cn("relative", className)}
    >
      <div
        ref={innerRef}
        className="relative"
        style={{ contain: "layout style" }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={width}
          height={height}
          viewBox={viewBox}
          preserveAspectRatio={preserveAspectRatio}
          className="w-full h-full"
        >
          <path
            id={resolvedPathId}
            d={path}
            stroke={showPath ? "currentColor" : "none"}
            fill="none"
          />
        </svg>
        {items.map(({ child, repeatIndex, itemIndex, key }) => (
          <MarqueeItem
            key={key}
            offset={offset}
            itemIndex={itemIndex}
            total={items.length}
            path={path}
            draggable={draggable}
            grabCursor={grabCursor}
            enableRollingZIndex={enableRollingZIndex}
            computeZ={computeZ}
            ariaHidden={repeatIndex > 0}
            onHover={(val) => {
              hovered.current = val;
            }}
          >
            {child}
          </MarqueeItem>
        ))}
      </div>
    </div>
  );
}

function MarqueeItem({
  children,
  offset,
  itemIndex,
  total,
  path,
  draggable,
  grabCursor,
  enableRollingZIndex,
  computeZ,
  ariaHidden,
  onHover,
}: {
  children: React.ReactNode;
  offset: ReturnType<typeof useMotionValue<number>>;
  itemIndex: number;
  total: number;
  path: string;
  draggable: boolean;
  grabCursor: boolean;
  enableRollingZIndex: boolean;
  computeZ: (pct: number) => number | undefined;
  ariaHidden: boolean;
  onHover: (v: boolean) => void;
}) {
  const offsetDistance = useTransform(offset, (v) => {
    const raw = v + (100 * itemIndex) / total;
    const mod = ((raw % 100) + 100) % 100;
    return `${mod}%`;
  });
  const pctNum = useMotionValue(0);
  const zIndex = useTransform(pctNum, (v) => computeZ(v) ?? 1);

  useEffect(() => {
    return offsetDistance.on("change", (val) => {
      const m = val.match(/^([\d.]+)%$/);
      if (m?.[1]) pctNum.set(parseFloat(m[1]));
    });
  }, [offsetDistance, pctNum]);

  return (
    <motion.div
      className={cn("absolute top-0 left-0", draggable && grabCursor && "cursor-grab")}
      style={{
        offsetPath: `path('${path}')`,
        offsetDistance,
        zIndex: enableRollingZIndex ? zIndex : undefined,
        willChange: "offset-distance",
        backfaceVisibility: "hidden",
      }}
      aria-hidden={ariaHidden}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
    >
      {children}
    </motion.div>
  );
}

export function HeroSection() {
  const cfg = SITE_CONFIG.section2Hero;

  return (
    <section className="relative overflow-hidden flex min-h-[100dvh] h-[100dvh] w-full flex-col overflow-x-hidden bg-[#FAFAF7]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,300..800&family=Work+Sans:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap');
        .hero-display { font-family: 'Bricolage Grotesque', sans-serif; }
        .hero-body { font-family: 'Work Sans', sans-serif; }
        .hero-mono { font-family: 'JetBrains Mono', monospace; }
      `}</style>

      <div className="hero-mono flex items-center justify-between px-6 pt-4 xs:pt-5 sm:px-14 sm:pt-8 text-[11px] uppercase tracking-[0.25em] text-[#8A8A80] z-20 shrink-0">
        <span>{cfg.eyebrow}</span>
      </div>

      <div className="px-6 pt-2 xs:pt-4 sm:px-14 sm:pt-16 z-20 relative flex flex-col flex-1 justify-between sm:justify-start pb-2 xs:pb-4 sm:pb-0">
        <h1 className="hero-display text-[11vw] xs:text-5xl sm:text-7xl lg:text-8xl leading-[0.92] sm:leading-[0.88] tracking-tight text-[#14140F] shrink-0">
          <span className="font-light">{cfg.titleLine1}</span>
          <br />
          <span className="font-bold">{cfg.titleLine2}</span>
          <br />
          <span className="font-bold mt-0.5 sm:mt-1 mb-1 sm:mb-2 text-amber-500">
            {cfg.titleLine3}
          </span>
        </h1>

        <div className="block sm:hidden my-auto w-full relative overflow-visible h-[220px] xs:h-[240px] pointer-events-auto scale-[1.22] origin-center rotate-[15deg]">
          <CurvedPathMarquee
            path={CURVE_PATH}
            viewBox="0 0 996 330"
            width="100%"
            height="100%"
            baseVelocity={5}
            slowdownOnHover
            draggable
            repeat={1}
            dragSensitivity={0.08}
            dragVelocityDecay={0.98}
            slowDownFactor={0.05}
            slowDownSpringConfig={{ damping: 60, stiffness: 300 }}
            className="w-full h-full"
            responsive
            grabCursor
          >
            {cfg.trailImages.map((src, idx) => (
              <div
                key={idx}
                className="h-[105px] w-[115px] overflow-hidden border border-[#14140F]/15 bg-[#14140F]/10 rounded-sm transition-transform duration-300 ease-out hover:scale-105 shadow-sm"
              >
                <img
                  src={src}
                  alt={`Memory ${idx + 1}`}
                  draggable={false}
                  className="h-full w-full object-cover grayscale transition-[filter] duration-300 ease-out hover:grayscale-0"
                />
              </div>
            ))}
          </CurvedPathMarquee>
        </div>

        <div className="hidden sm:block sm:absolute sm:top-52 sm:bottom-auto sm:left-1/2 sm:w-screen sm:-rotate-10 sm:-translate-x-1/2 sm:z-10 pointer-events-auto sm:mx-0 overflow-visible h-[300px]">
          <CurvedPathMarquee
            path={CURVE_PATH}
            viewBox="0 0 996 330"
            width="100%"
            height="300"
            baseVelocity={5}
            slowdownOnHover
            draggable
            repeat={2}
            dragSensitivity={0.08}
            dragVelocityDecay={0.98}
            slowDownFactor={0.05}
            slowDownSpringConfig={{ damping: 60, stiffness: 300 }}
            className="w-full h-full"
            responsive
            grabCursor
          >
            {cfg.trailImages.map((src, idx) => (
              <div
                key={idx}
                className="h-14 w-14 overflow-hidden border border-[#14140F]/15 bg-[#14140F]/5 rounded-sm transition-transform duration-300 ease-out hover:scale-105"
              >
                <img
                  src={src}
                  alt={`Memory ${idx + 1}`}
                  draggable={false}
                  className="h-full w-full object-cover grayscale transition-[filter] duration-300 ease-out hover:grayscale-0"
                />
              </div>
            ))}
          </CurvedPathMarquee>
        </div>

        <div className="mt-1 xs:mt-3 sm:mt-6 shrink-0">
          <div className="h-px w-16 xs:w-20 bg-[#9C7A3F]" />
          <p className="hero-body mt-2 xs:mt-3 sm:mt-6 max-w-sm sm:max-w-sm text-[13px] xs:text-[14px] sm:text-base leading-[1.55] sm:leading-[1.65] text-[#2c2c26]">
            {cfg.message}
          </p>
        </div>
      </div>

      <div className="mt-auto flex items-center justify-between px-6 pb-4 xs:pb-5 sm:px-14 sm:pb-8 z-20 shrink-0">
        <div className="h-px flex-1 bg-[#14140F]/10" />
        <span className="hero-mono px-4 text-[10px] uppercase tracking-[0.25em] text-[#8A8A80]">
          {cfg.footerLabel}
        </span>
      </div>
    </section>
  );
}
