"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import {
  motion,
  MotionValue,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";
import { SITE_CONFIG } from "@/config/customize";

const ScrollAnimContext = createContext<{ scrollYProgress: MotionValue<number> } | undefined>(
  undefined
);

function useContainerScrollAnimationContext() {
  const ctx = useContext(ScrollAnimContext);
  if (!ctx) {
    throw new Error(
      "useContainerScrollAnimationContext must be used within ContainerScrollAnimation"
    );
  }
  return ctx;
}

function ContainerScrollAnimation({
  spacerClass,
  className,
  children,
  smooth = true,
}: {
  spacerClass?: string;
  className?: string;
  children: React.ReactNode;
  smooth?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const rawProgress = useMotionValue(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const scroller =
      el.closest("#main-scroll-container") ||
      document.getElementById("main-scroll-container");

    const update = () => {
      const rect = el.getBoundingClientRect();
      const top = -rect.top;
      const total = rect.height - window.innerHeight;
      if (total <= 0) {
        rawProgress.set(0);
        return;
      }
      rawProgress.set(Math.min(1, Math.max(0, top / total)));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    document.addEventListener("scroll", update, { passive: true });
    scroller?.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });

    return () => {
      window.removeEventListener("scroll", update);
      document.removeEventListener("scroll", update);
      scroller?.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [rawProgress]);

  const smoothProgress = useSpring(rawProgress, {
    damping: 30,
    stiffness: 90,
    mass: 0.25,
    restDelta: 1e-4,
  });

  return (
    <ScrollAnimContext.Provider
      value={{ scrollYProgress: smooth ? smoothProgress : rawProgress }}
    >
      <div ref={ref} className={cn("relative w-full", spacerClass || "h-[180vh]", className)}>
        {children}
      </div>
    </ScrollAnimContext.Provider>
  );
}

function ClipReveal({
  insetRange = [48, 0],
  inputRange = [0, 1],
  className,
  children,
}: {
  insetRange?: [number, number];
  inputRange?: [number, number];
  className?: string;
  children: React.ReactNode;
}) {
  const { scrollYProgress } = useContainerScrollAnimationContext();
  const inset = useTransform(scrollYProgress, inputRange, insetRange);
  const clipPath = useTransform(inset, (v) => `inset(0px ${v}px)`);
  return (
    <motion.div className={className} style={{ clipPath }}>
      {children}
    </motion.div>
  );
}

function CenterColumn({
  yRange = ["0%", "0%"],
  inputRange = [0, 1],
  className,
  children,
}: {
  yRange?: [string, string];
  inputRange?: [number, number];
  className?: string;
  children: React.ReactNode;
}) {
  const { scrollYProgress } = useContainerScrollAnimationContext();
  const y = useTransform(scrollYProgress, inputRange, yRange);
  return (
    <motion.div style={{ y }} className={cn("relative", className)}>
      {children}
    </motion.div>
  );
}

function ScaleZoom({
  scaleRange,
  inputRange,
  className,
  style,
  children,
}: {
  scaleRange: number[];
  inputRange: number[];
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const { scrollYProgress } = useContainerScrollAnimationContext();
  const scale = useTransform(scrollYProgress, inputRange, scaleRange);
  return (
    <motion.div className={className} style={{ scale, ...style }}>
      {children}
    </motion.div>
  );
}

function SideColumn({
  children,
  className = "",
  yRange = ["-10%", "0%"],
  opacityRange = [0, 0.45, 1],
}: {
  children: React.ReactNode;
  className?: string;
  yRange?: [string, string];
  opacityRange?: [number, number, number];
}) {
  const { scrollYProgress } = useContainerScrollAnimationContext();
  const y = useTransform(scrollYProgress, [0, 1], yRange);
  const opacity = useTransform(scrollYProgress, [0, 0.22, 0.65], opacityRange);
  return (
    <motion.div
      style={{ y, opacity, willChange: "transform, opacity" }}
      className={`flex flex-col gap-2 flex-1 ${className}`}
    >
      {children}
    </motion.div>
  );
}

export default function ParallaxGallery() {
  const [isMobile, setIsMobile] = useState(false);
  const cfg = SITE_CONFIG.section5Gallery;

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <ContainerScrollAnimation className="relative w-full" spacerClass="h-[180vh]">
      <div className="sticky top-0 h-dvh w-full overflow-hidden flex items-center justify-center bg-black">
        <ClipReveal insetRange={[0, 0]} className="h-full w-full relative">
          <ScaleZoom
            inputRange={[0, 0.25, 0.7, 0.92]}
            scaleRange={isMobile ? [3.05, 2.25, 1.4, 1] : [3.45, 2.7, 1.35, 1]}
            style={{
              transformOrigin: "center center",
              willChange: "transform",
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
            }}
            className="flex bg-black gap-1.5 sm:gap-2 overflow-hidden px-2 sm:px-4 md:px-6 h-full items-center justify-center w-full"
          >
            <SideColumn opacityRange={[0, 0.45, 1]} yRange={["-10%", "0%"]}>
              {cfg.leftColumn.map((src, idx) => (
                <img
                  key={idx}
                  className="aspect-[3/4] md:aspect-[4/2.5] inline-block align-middle h-auto max-h-full w-full object-cover rounded-md"
                  src={src}
                  alt={`Birthday Girl ${SITE_CONFIG.person.name}`}
                />
              ))}
            </SideColumn>

            <CenterColumn
              yRange={["0%", "0%"]}
              className={`flex ${isMobile ? "mt-[-12%]" : "mt-[-20%]"} relative flex-col gap-1.5 sm:gap-2 flex-1`}
            >
              {cfg.centerColumn.map((src, idx) => (
                <img
                  key={idx}
                  className="aspect-[3/4] md:aspect-[4/2.5] inline-block align-middle h-auto max-h-full w-full object-cover object-[center_20%] rounded-md"
                  src={src}
                  alt={`Birthday Girl ${SITE_CONFIG.person.name}`}
                />
              ))}
            </CenterColumn>

            <SideColumn opacityRange={[0, 0.45, 1]} yRange={["-10%", "0%"]}>
              {cfg.rightColumn.map((src, idx) => (
                <img
                  key={idx}
                  className="aspect-[3/4] md:aspect-[4/2.5] inline-block align-middle h-auto max-h-full w-full object-cover rounded-md"
                  src={src}
                  alt={`Birthday Girl ${SITE_CONFIG.person.name}`}
                />
              ))}
            </SideColumn>
          </ScaleZoom>
        </ClipReveal>
      </div>
    </ContainerScrollAnimation>
  );
}
