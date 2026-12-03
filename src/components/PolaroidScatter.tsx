"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useAnimationControls,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { cn } from "@/lib/utils";
import { SITE_CONFIG } from "@/config/customize";

function DraggableCard({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const controls = useAnimationControls();
  const [constraints, setConstraints] = useState({ top: 0, left: 0, right: 0, bottom: 0 });
  const velX = useVelocity(mouseX);
  const velY = useVelocity(mouseY);

  const springCfg = { stiffness: 100, damping: 20, mass: 0.5 };
  const rotateX = useSpring(useTransform(mouseY, [-300, 300], [25, -25]), springCfg);
  const rotateY = useSpring(useTransform(mouseX, [-300, 300], [-25, 25]), springCfg);
  const opacity = useSpring(useTransform(mouseX, [-300, 0, 300], [0.8, 1, 0.8]), springCfg);
  const glareOpacity = useSpring(useTransform(mouseX, [-300, 0, 300], [0.2, 0, 0.2]), springCfg);

  useEffect(() => {
    const update = () => {
      setConstraints({
        top: -window.innerHeight / 2,
        left: -window.innerWidth / 2,
        right: window.innerWidth / 2,
        bottom: window.innerHeight / 2,
      });
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <motion.div
      ref={cardRef}
      drag
      dragConstraints={constraints}
      onDragStart={() => {
        document.body.style.cursor = "grabbing";
      }}
      onDragEnd={(_, info) => {
        document.body.style.cursor = "default";
        controls.start({
          rotateX: 0,
          rotateY: 0,
          transition: { type: "spring", ...springCfg },
        });
        const vx = velX.get();
        const vy = velY.get();
        const bounce = Math.min(0.8, Math.hypot(vx, vy) / 1000);
        animate(info.point.x, info.point.x + 0.3 * vx, {
          duration: 0.8,
          ease: [0.2, 0, 0, 1],
          bounce,
          type: "spring",
          stiffness: 50,
          damping: 15,
          mass: 0.8,
        });
        animate(info.point.y, info.point.y + 0.3 * vy, {
          duration: 0.8,
          ease: [0.2, 0, 0, 1],
          bounce,
          type: "spring",
          stiffness: 50,
          damping: 15,
          mass: 0.8,
        });
      }}
      style={{ rotateX, rotateY, opacity, willChange: "transform" }}
      animate={controls}
      whileHover={{ scale: 1.02 }}
      onMouseMove={(e) => {
        const rect = cardRef.current?.getBoundingClientRect() ?? {
          width: 0,
          height: 0,
          left: 0,
          top: 0,
        };
        mouseX.set(e.clientX - (rect.left + rect.width / 2));
        mouseY.set(e.clientY - (rect.top + rect.height / 2));
      }}
      onMouseLeave={() => {
        mouseX.set(0);
        mouseY.set(0);
      }}
      className={cn(
        "relative max-sm:min-h-0 max-sm:w-auto min-h-60 w-52 overflow-hidden rounded-md bg-white max-sm:p-2 p-4 shadow-2xl transform-3d cursor-grab active:cursor-grabbing",
        className
      )}
    >
      {children}
      <motion.div
        style={{ opacity: glareOpacity }}
        className="pointer-events-none absolute inset-0 bg-white select-none mix-blend-overlay"
      />
    </motion.div>
  );
}

const POSITIONS = [
  "top-[6%] left-[8%] rotate-[-11deg] sm:top-[8%] sm:left-[8%] sm:right-auto sm:bottom-auto sm:rotate-[-8deg]",
  "top-[10%] left-[58%] rotate-[9deg] sm:top-[15%] sm:left-[35%] sm:right-auto sm:bottom-auto sm:rotate-[6deg]",
  "top-[20%] left-[30%] rotate-[4deg] sm:top-[10%] sm:right-[10%] sm:left-auto sm:bottom-auto sm:rotate-[-5deg]",
  "top-[33%] left-[5%] rotate-[-8deg] sm:top-[45%] sm:left-[12%] sm:right-auto sm:bottom-auto sm:rotate-[7deg]",
  "top-[38%] left-[60%] rotate-[12deg] sm:top-[50%] sm:left-[40%] sm:right-auto sm:bottom-auto sm:rotate-[-6deg]",
  "top-[50%] left-[24%] rotate-[-5deg] sm:top-[40%] sm:right-[12%] sm:left-auto sm:bottom-auto sm:rotate-[10deg]",
  "top-[57%] left-[58%] rotate-[8deg] sm:top-auto sm:bottom-[10%] sm:left-[18%] sm:right-auto sm:rotate-[-10deg]",
  "top-[66%] left-[8%] rotate-[-12deg] sm:top-auto sm:bottom-[12%] sm:left-[45%] sm:right-auto sm:rotate-[5deg]",
  "top-[74%] left-[36%] rotate-[6deg] sm:top-auto sm:bottom-[8%] sm:right-[15%] sm:left-auto sm:rotate-[-7deg]",
  "top-[80%] left-[62%] rotate-[-7deg] sm:top-[28%] sm:right-[22%] sm:left-auto sm:bottom-auto sm:rotate-[4deg]",
];

export default function PolaroidScatter() {
  const items = SITE_CONFIG.section3MemoryBoard.polaroids;

  return (
    <div className="[perspective:3000px] relative min-h-[100dvh] h-[100dvh] w-full overflow-hidden bg-[#d9d3c7] before:absolute before:inset-0 before:pointer-events-none before:bg-[linear-gradient(rgba(120,110,90,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(120,110,90,0.12)_1px,transparent_1px)] before:bg-[size:30px_30px] sm:before:bg-[size:40px_40px] after:absolute after:inset-0 after:pointer-events-none after:bg-[radial-gradient(circle,transparent_30%,rgba(0,0,0,0.08))]">
      {items.map((item, idx) => (
        <DraggableCard
          key={`${item.src}-${idx}`}
          className={`
            absolute
            ${POSITIONS[idx % POSITIONS.length]}
            bg-white
            rounded-xl
            shadow-2xl
            max-sm:rounded-lg
            max-sm:shadow-lg
            max-sm:p-1.5
            p-3
            max-sm:w-fit
            max-sm:max-w-fit
            overflow-visible
            cursor-grab
            active:cursor-grabbing
            touch-none
            select-none
            z-10
            hover:scale-[1.03]
          `}
        >
          <div className="relative overflow-visible">
            {item.isVideo ? (
              <video
                src={item.src}
                autoPlay
                loop
                muted
                playsInline
                className="h-20 w-20 xs:h-24 xs:w-24 sm:h-56 sm:w-56 rounded-md sm:rounded-lg object-cover pointer-events-none select-none"
              />
            ) : (
              <img
                src={item.src}
                alt={item.caption}
                draggable={false}
                className="h-20 w-20 xs:h-24 xs:w-24 sm:h-56 sm:w-56 rounded-md sm:rounded-lg object-cover pointer-events-none select-none"
              />
            )}
            <div className="absolute -top-2 -right-2 sm:-top-7 sm:-right-7 text-base xs:text-lg sm:text-5xl z-50 pointer-events-none drop-shadow-md">
              ❤️
            </div>
            <p
              className="mt-1 sm:mt-3 text-center text-neutral-700 text-xs xs:text-sm sm:text-3xl font-semibold pointer-events-none leading-tight"
              style={{ fontFamily: "'Caveat', cursive" }}
            >
              {item.caption}
            </p>
          </div>
        </DraggableCard>
      ))}
      <div className="absolute top-14 left-6 sm:top-20 sm:left-20 text-3xl sm:text-5xl opacity-30 pointer-events-none">
        ✿
      </div>
      <div className="absolute bottom-14 right-6 sm:bottom-20 sm:right-20 text-3xl sm:text-5xl opacity-30 pointer-events-none">
        ♡
      </div>
      <div className="absolute top-[45%] right-[4%] text-2xl sm:text-4xl opacity-30 pointer-events-none">
        ✨
      </div>
    </div>
  );
}
