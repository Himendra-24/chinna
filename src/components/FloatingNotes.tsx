"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimationControls } from "framer-motion";
import { SITE_CONFIG } from "@/config/customize";

interface ButterflyNote {
  id: string;
  title: string;
  text: string;
  accent: string;
}

const rand = (min: number, max: number) => min + Math.random() * (max - min);
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

function randomPoint(width: number, height: number, pad = 60) {
  return {
    x: rand(pad, Math.max(pad + 1, width - pad)),
    y: rand(pad, Math.max(pad + 1, height - pad)),
  };
}

function Wing({
  side,
  idPrefix,
  accent,
  flapMs,
  delay,
}: {
  side: "left" | "right";
  idPrefix: string;
  accent: string;
  flapMs: number;
  delay: number;
}) {
  const gradId = `${idPrefix}-grad-${side}`;
  const isLeft = side === "left";

  return (
    <motion.svg
      viewBox="0 0 84 120"
      style={{
        position: "absolute",
        left: isLeft ? undefined : "50%",
        right: isLeft ? "50%" : undefined,
        top: 0,
        width: 42,
        height: 60,
        transformOrigin: isLeft ? "100% 18%" : "0% 18%",
        overflow: "visible",
        transform: isLeft ? "scaleX(-1)" : undefined,
      }}
      animate={{ rotateY: [10, 62, 10], rotateZ: [0, -4, 0] }}
      transition={{ duration: flapMs / 1000, repeat: Infinity, ease: "easeInOut", delay }}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity={0.85} />
          <stop offset="100%" stopColor={accent} stopOpacity={0.42} />
        </linearGradient>
      </defs>
      <path
        d="M4 18 C 18 4, 44 2, 62 14 C 76 23, 78 40, 66 48 C 54 55, 34 52, 20 44 C 10 38, 3 28, 4 18 Z"
        fill={`url(#${gradId})`}
        stroke={accent}
        strokeOpacity={0.35}
        strokeWidth={0.6}
      />
      <g stroke="rgba(15,12,10,0.32)" strokeWidth={0.7} fill="none" strokeLinecap="round">
        <path d="M6 20 C 24 16, 42 14, 60 17" />
        <path d="M6 22 C 22 24, 40 26, 58 28" />
        <path d="M8 30 C 22 32, 36 36, 50 42" />
      </g>
      <path
        d="M4 42 C 6 56, 16 70, 32 76 C 42 80, 50 74, 48 64 C 46 56, 36 52, 26 50 C 16 48, 6 46, 4 42 Z"
        fill={`url(#${gradId})`}
        opacity={0.92}
        stroke={accent}
        strokeOpacity={0.3}
        strokeWidth={0.6}
      />
      <g stroke="rgba(15,12,10,0.28)" strokeWidth={0.6} fill="none" strokeLinecap="round">
        <path d="M8 46 C 18 52, 26 58, 34 66" />
        <path d="M6 44 C 14 50, 20 58, 24 68" />
      </g>
      <circle cx="30" cy="63" r="3.4" fill="none" stroke={accent} strokeOpacity={0.55} strokeWidth={0.7} />
      <circle cx="30" cy="63" r="1.2" fill={accent} fillOpacity={0.6} />
    </motion.svg>
  );
}

function ButterflyIcon({
  idPrefix,
  accent,
  flapMs,
}: {
  idPrefix: string;
  accent: string;
  flapMs: number;
}) {
  return (
    <div style={{ width: 60, height: 60, perspective: 320, position: "relative" }}>
      <Wing side="right" idPrefix={idPrefix} accent={accent} flapMs={flapMs} delay={0} />
      <Wing side="left" idPrefix={idPrefix} accent={accent} flapMs={flapMs} delay={0} />
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "10%",
          width: 4,
          height: 8,
          borderRadius: "50%",
          background: "rgba(18,15,13,0.85)",
          transform: "translateX(-50%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "17%",
          width: 3,
          height: 26,
          borderRadius: "40%",
          background: "linear-gradient(180deg, rgba(18,15,13,0.85), rgba(18,15,13,0.5))",
          transform: "translateX(-50%)",
        }}
      />
      <svg
        viewBox="0 0 40 24"
        style={{
          position: "absolute",
          left: "50%",
          top: "-14%",
          width: 26,
          height: 16,
          transform: "translateX(-50%)",
          overflow: "visible",
        }}
      >
        <path d="M20 20 C 14 12, 8 8, 4 4" stroke="rgba(18,15,13,0.75)" strokeWidth={1} fill="none" strokeLinecap="round" />
        <path d="M20 20 C 26 12, 32 8, 36 4" stroke="rgba(18,15,13,0.75)" strokeWidth={1} fill="none" strokeLinecap="round" />
        <circle cx="4" cy="4" r="1.4" fill="rgba(18,15,13,0.8)" />
        <circle cx="36" cy="4" r="1.4" fill="rgba(18,15,13,0.8)" />
      </svg>
    </div>
  );
}

function FlyingButterfly({
  note,
  bounds,
  onOpen,
}: {
  note: ButterflyNote;
  bounds: { width: number; height: number };
  onOpen: (id: string) => void;
}) {
  const controls = useAnimationControls();
  const flapMs = useRef(rand(260, 420)).current;
  const activeRef = useRef(true);
  const [hovered, setHovered] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    activeRef.current = true;
    let cancelled = false;

    async function flyLoop() {
      let cur = randomPoint(bounds.width, bounds.height);
      controls.set({ x: cur.x, y: cur.y, rotate: 0, opacity: 1 });

      while (!cancelled && activeRef.current) {
        const next = randomPoint(bounds.width, bounds.height);
        const dist = Math.hypot(next.x - cur.x, next.y - cur.y);
        const dx = next.x - cur.x;
        const dy = next.y - cur.y;
        const nx = -dy;
        const len = Math.hypot(nx, dx) || 1;
        const segs = dist > 380 ? Math.round(rand(4, 6)) : dist > 160 ? Math.round(rand(2, 4)) : 1;
        const r = Math.random();
        const bend = r < 0.25 ? rand(0.05, 0.1) : r < 0.7 ? rand(0.12, 0.26) : rand(0.28, 0.42);
        const alternate = Math.random() < 0.5;
        const pts = [cur];
        for (let i = 1; i < segs; i++) {
          const t = i / segs;
          const bx = cur.x + dx * t;
          const by = cur.y + dy * t;
          const amp = (alternate ? (i % 2 === 0 ? 1 : -1) : 1) * rand(0.6, 1) * bend * dist * Math.sin(Math.PI * t);
          pts.push({
            x: clamp(bx + (nx / len) * amp, 40, bounds.width - 40),
            y: clamp(by + (dx / len) * amp, 40, bounds.height - 40),
          });
        }
        pts.push(next);

        const speeds = pts.map(() => rand(70, 130));
        const segLens: number[] = [];
        for (let i = 1; i < pts.length; i++) {
          segLens.push(Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
        }
        const segDurs = segLens.map((l, i) => Math.max(0.35, l / speeds[i]));
        const totalSum = segDurs.reduce((a, b) => a + b, 0);
        const totalDur = clamp(totalSum, 1.4, 7);
        let acc = 0;
        const times = [0];
        for (const d of segDurs) {
          acc += d;
          times.push(acc / totalSum);
        }

        const rots = pts.map((p, idx) => {
          if (idx === 0 || idx === pts.length - 1) return 0;
          const prev = pts[idx - 1];
          const nxt = pts[idx + 1] ?? p;
          const a1 = Math.atan2(p.y - prev.y, p.x - prev.x);
          const a2 = Math.atan2(nxt.y - p.y, nxt.x - p.x);
          return clamp(0.6 * (((a2 - a1) * 180) / Math.PI), -16, 16);
        });

        await controls.start({
          x: pts.map((p) => p.x),
          y: pts.map((p) => p.y),
          rotate: rots,
          transition: { duration: totalDur, ease: "easeInOut", times },
        });
        cur = next;

        if (!cancelled && activeRef.current) {
          const action = Math.random();
          if (action < 0.22) {
            const flutters = Math.round(rand(2, 4));
            for (let f = 0; f < flutters && !cancelled && activeRef.current; f++) {
              await controls.start({
                x: cur.x + rand(-6, 6),
                y: cur.y + rand(-6, 6),
                rotate: rand(-4, 4),
                transition: { duration: rand(0.3, 0.5), ease: "easeInOut" },
              });
            }
          } else if (action < 0.47) {
            await controls.start({ opacity: 0, transition: { duration: rand(0.5, 0.9), ease: "easeInOut" } });
            setHidden(true);
            const waitMs = Math.random() < 0.3 ? rand(3200, 6500) : rand(600, 2000);
            await new Promise((res) => setTimeout(res, waitMs));
            if (cancelled || !activeRef.current) return;
            const respawn = randomPoint(bounds.width, bounds.height);
            controls.set({ x: respawn.x, y: respawn.y });
            cur = respawn;
            setHidden(false);
            await controls.start({ opacity: 1, transition: { duration: rand(0.6, 1), ease: "easeOut" } });
          }
        }
      }
    }

    flyLoop();
    return () => {
      cancelled = true;
      activeRef.current = false;
    };
  }, [controls, bounds.width, bounds.height]);

  return (
    <motion.div
      layoutId={`note-${note.id}`}
      onClick={() => {
        activeRef.current = false;
        onOpen(note.id);
      }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      animate={controls}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        pointerEvents: hidden ? "none" : "auto",
        cursor: "pointer",
        willChange: "transform",
      }}
      whileHover={{ scale: 1.12 }}
      whileTap={{ scale: 0.94 }}
    >
      <motion.div
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        style={{
          filter: hovered ? "drop-shadow(0 2px 6px rgba(0,0,0,0.45))" : "drop-shadow(0 1px 3px rgba(0,0,0,0.3))",
          transition: "filter 0.3s ease",
        }}
      >
        <ButterflyIcon idPrefix={note.id} accent={note.accent} flapMs={flapMs} />
      </motion.div>
    </motion.div>
  );
}

function NoteModal({ note, onClose }: { note: ButterflyNote; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(12,10,9,0.6)",
        backdropFilter: "blur(4px)",
        pointerEvents: "auto",
      }}
    >
      <motion.div
        layoutId={`note-${note.id}`}
        onClick={(e) => e.stopPropagation()}
        transition={{ type: "spring", stiffness: 240, damping: 26 }}
        className="fn-card"
        style={{
          width: "min(380px, 88vw)",
          padding: "2.4rem 2.1rem 2rem",
          background: "#1E1A17",
          position: "relative",
          clipPath:
            "polygon(0% 1.5%,3% 0%,9% 1.2%,16% 0%,24% 1.4%,32% 0.2%,40% 1.1%,48% 0%,56% 1.3%,64% 0.1%,72% 1.2%,80% 0%,88% 1%,94% 0.2%,100% 1.4%,100% 98.5%,96% 100%,90% 98.7%,83% 100%,75% 98.6%,67% 100%,59% 98.8%,51% 100%,43% 98.7%,35% 100%,27% 98.6%,19% 100%,11% 98.8%,4% 100%,0% 98.6%)",
          boxShadow: "0 24px 60px -18px rgba(0,0,0,0.7)",
        }}
      >
        <svg
          style={{ position: "absolute", inset: 0, opacity: 0.05, mixBlendMode: "overlay", pointerEvents: "none" }}
          width="100%"
          height="100%"
        >
          <filter id="fn-grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#fn-grain)" />
        </svg>
        <div
          style={{
            position: "absolute",
            top: "34%",
            left: 0,
            right: 0,
            height: 1,
            background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.08) 20%, rgba(255,255,255,0.08) 80%, transparent)",
            pointerEvents: "none",
          }}
        />
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.35 }}
          style={{ position: "relative" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.1rem" }}>
            <span
              style={{
                fontFamily: "'JetBrains Mono', ui-monospace, monospace",
                fontSize: "0.72rem",
                letterSpacing: "0.02em",
                color: note.accent,
              }}
            >
              N°{note.title}
            </span>
            <span style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.12)" }} />
          </div>
          <p
            style={{
              fontFamily: "'Newsreader', ui-serif, Georgia, serif",
              fontWeight: 400,
              fontSize: "1.2rem",
              lineHeight: 1.6,
              color: "#EDE6DA",
              margin: 0,
              letterSpacing: "0.005em",
            }}
          >
            {note.text}
          </p>
        </motion.div>
        <button
          onClick={onClose}
          aria-label="Close note"
          style={{
            position: "absolute",
            top: 16,
            right: 18,
            border: "none",
            background: "transparent",
            color: "rgba(237,230,218,0.55)",
            cursor: "pointer",
            fontFamily: "'JetBrains Mono', ui-monospace, monospace",
            fontSize: "0.85rem",
            lineHeight: 1,
          }}
        >
          close
        </button>
      </motion.div>
    </motion.div>
  );
}

export default function FloatingNotes({
  notes = SITE_CONFIG.section3MemoryBoard.butterflies,
}: {
  notes?: ButterflyNote[];
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [bounds, setBounds] = useState({ width: 1200, height: 800 });
  const [activeId, setActiveId] = useState<string | null>(null);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const obs = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width > 0 && height > 0) setBounds({ width, height });
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const activeNote = useMemo(
    () => notes.find((n) => n.id === activeId) || null,
    [notes, activeId]
  );

  return (
    <div
      ref={rootRef}
      className="fn-root"
      style={{ position: "absolute", inset: 0, zIndex: 5, pointerEvents: "none" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;1,6..72,400&family=JetBrains+Mono:wght@400;500&display=swap');
      `}</style>
      {notes.map((note) =>
        note.id === activeId ? null : (
          <FlyingButterfly
            key={`${note.id}-${cycle}`}
            note={note}
            bounds={bounds}
            onOpen={setActiveId}
          />
        )
      )}
      <AnimatePresence>
        {activeNote && (
          <NoteModal
            key={activeNote.id}
            note={activeNote}
            onClose={() => {
              setActiveId(null);
              setCycle((c) => c + 1);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
