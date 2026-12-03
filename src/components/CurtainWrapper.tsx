"use client";

import React, { memo, useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { SITE_CONFIG } from "@/config/customize";

const DEFAULT_TARGET_DATE = new Date(SITE_CONFIG.person.curtainTargetDate);

const flipDigitVariants = cva("relative select-none", {
  variants: {
    size: {
      sm: "w-10 min-w-10 h-14 text-3xl",
      md: "w-13 sm:w-15 min-w-13 sm:min-w-15 h-18 sm:h-22 text-4xl sm:text-5xl",
      lg: "w-14 sm:w-18 md:w-20 min-w-14 sm:min-w-18 md:min-w-20 h-20 sm:h-26 md:h-28 text-5xl sm:text-6xl md:text-7xl",
      xl: "w-18 sm:w-22 md:w-26 min-w-18 sm:min-w-22 md:min-w-26 h-26 sm:h-32 md:h-38 text-6xl sm:text-7xl md:text-8xl",
    },
  },
  defaultVariants: { size: "lg" },
});

const flapTopClass = cn(
  "absolute inset-x-0 top-0 h-1/2 overflow-hidden select-none",
  "rounded-t-xl border-t border-x border-[#8a6d40]",
  "bg-gradient-to-b from-[#2c1c11] via-[#1d120a] to-[#140c07]",
  "shadow-[inset_0_1px_0_rgba(243,230,207,0.22),inset_0_-2px_4px_rgba(0,0,0,0.5)]"
);

const flapBottomClass = cn(
  "absolute inset-x-0 bottom-0 h-1/2 overflow-hidden select-none",
  "rounded-b-xl border-b border-x border-[#8a6d40]",
  "bg-gradient-to-b from-[#180f08] via-[#120a05] to-[#0b0603]",
  "shadow-[inset_0_2px_4px_rgba(255,255,255,0.06)]"
);

const separatorHeightClass: Record<"sm" | "md" | "lg" | "xl", string> = {
  sm: "h-14",
  md: "h-18 sm:h-22",
  lg: "h-20 sm:h-26 md:h-28",
  xl: "h-26 sm:h-32 md:h-38",
};

function DigitText({
  children,
  position,
}: {
  children: React.ReactNode;
  position: "top" | "bottom";
}) {
  return (
    <span
      className="absolute inset-x-0 w-full h-[200%] flex items-center justify-center font-bold select-none tracking-tight text-[#f7e8d0] antialiased leading-none"
      style={{
        top: position === "top" ? "0%" : "-100%",
        fontFamily: "'JetBrains Mono', 'Bebas Neue', monospace",
        textShadow:
          "0 2px 8px rgba(0,0,0,0.7), 0 0 16px rgba(240,168,60,0.18)",
        WebkitFontSmoothing: "antialiased",
        MozOsxFontSmoothing: "grayscale",
      }}
    >
      {children}
    </span>
  );
}

const FlipDigit = memo(function FlipDigit({
  digit,
  size = "lg",
  className,
}: {
  digit: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}) {
  const [current, setCurrent] = useState(digit);
  const [previous, setPrevious] = useState(digit);
  const [flipping, setFlipping] = useState(false);

  if (digit !== current) {
    setPrevious(current);
    setCurrent(digit);
    setFlipping(true);
  }

  useEffect(() => {
    if (!flipping) return;
    const id = setTimeout(() => setFlipping(false), 600);
    return () => clearTimeout(id);
  }, [flipping]);

  return (
    <div
      className={cn(
        flipDigitVariants({ size }),
        "relative select-none rounded-xl shadow-[0_8px_25px_rgba(0,0,0,0.85)]",
        className
      )}
      style={{ perspective: "1000px", WebkitPerspective: "1000px" }}
    >
      <div className={flapTopClass}>
        <DigitText position="top">{current}</DigitText>
      </div>
      <div className={flapBottomClass}>
        <DigitText position="bottom">{flipping ? previous : current}</DigitText>
      </div>
      {flipping && (
        <div
          className={cn(
            flapTopClass,
            "z-20 animate-card-flip-top pointer-events-none"
          )}
          style={{
            transformOrigin: "bottom center",
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
        >
          <DigitText position="top">{previous}</DigitText>
          <div className="absolute inset-0 bg-black pointer-events-none animate-flap-shade-top" />
        </div>
      )}
      {flipping && (
        <div
          className={cn(
            flapBottomClass,
            "z-10 animate-card-flip-bottom pointer-events-none"
          )}
          style={{
            transformOrigin: "top center",
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
          onAnimationEnd={(e) => {
            if (
              e.animationName === "flap-bottom-land" ||
              e.animationName === "bottom-flap-land"
            ) {
              setFlipping(false);
            }
          }}
        >
          <DigitText position="bottom">{current}</DigitText>
          <div className="absolute inset-0 bg-black pointer-events-none animate-flap-shade-bottom" />
        </div>
      )}
      <div className="absolute top-1/2 left-0 w-full h-[2px] -translate-y-1/2 bg-black/95 shadow-[0_1px_0_rgba(255,255,255,0.08)] z-30 pointer-events-none" />
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3.5px] h-3 bg-[#0a0604] rounded-r z-40 pointer-events-none border-r border-[#8a6d40] shadow-md" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[3.5px] h-3 bg-[#0a0604] rounded-l z-40 pointer-events-none border-l border-[#8a6d40] shadow-md" />
    </div>
  );
});

function getTimeLeft(countdown: boolean, targetDate?: Date) {
  const now = new Date();
  if (!countdown) {
    return {
      days: 0,
      hours: now.getHours(),
      minutes: now.getMinutes(),
      seconds: now.getSeconds(),
    };
  }
  const diff = Math.max(
    0,
    (targetDate || DEFAULT_TARGET_DATE).getTime() - now.getTime()
  );
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function FlipClock({
  countdown = false,
  targetDate,
  size = "lg",
  showDays = "auto",
  showLabels = true,
  onComplete,
  className,
}: {
  countdown?: boolean;
  targetDate?: Date;
  size?: "sm" | "md" | "lg" | "xl";
  showDays?: "auto" | "always" | "never";
  showLabels?: boolean;
  onComplete?: () => void;
  className?: string;
}) {
  const [time, setTime] = useState(() => getTimeLeft(countdown, targetDate));

  useEffect(() => {
    const id = setInterval(() => {
      const next = getTimeLeft(countdown, targetDate);
      if (countdown && targetDate && targetDate.getTime() <= Date.now()) {
        onComplete?.();
      }
      setTime((prev) =>
        prev.seconds === next.seconds &&
        prev.minutes === next.minutes &&
        prev.hours === next.hours &&
        prev.days === next.days
          ? prev
          : next
      );
    }, 250);
    return () => clearInterval(id);
  }, [countdown, targetDate, onComplete]);

  const daysStr = String(time.days).padStart(2, "0");
  const hoursStr = String(time.hours).padStart(2, "0");
  const minsStr = String(time.minutes).padStart(2, "0");
  const secsStr = String(time.seconds).padStart(2, "0");
  const displayDays =
    countdown && (showDays === "always" || (showDays === "auto" && time.days > 0));

  return (
    <div
      className={cn(
        "relative flex justify-center items-start gap-1.5 sm:gap-3",
        className
      )}
      aria-live="polite"
    >
      <span className="sr-only absolute">
        {`${time.days}d ${time.hours}:${time.minutes}:${time.seconds}`}
      </span>
      {displayDays && (
        <>
          <div className="flex flex-col items-center">
            <div className="flex space-x-1 sm:space-x-1.5">
              {daysStr.split("").map((d, idx) => (
                <FlipDigit key={`d-${idx}`} digit={d} size={size} />
              ))}
            </div>
            {showLabels && (
              <span className="text-[10px] sm:text-xs tracking-[0.25em] uppercase mt-2.5 font-mono font-semibold text-[#d4af6a]/90 select-none">
                Days
              </span>
            )}
          </div>
          <div className="flex flex-col items-center">
            <div
              className={cn(
                "flex items-center justify-center",
                separatorHeightClass[size]
              )}
            >
              <span className="font-mono font-bold text-xl sm:text-3xl md:text-4xl text-[#f0a83c] opacity-80 drop-shadow-[0_0_8px_rgba(240,168,60,0.55)] select-none">
                :
              </span>
            </div>
            {showLabels && (
              <span className="text-[10px] sm:text-xs mt-2.5 invisible select-none font-mono">
                _
              </span>
            )}
          </div>
        </>
      )}

      <div className="flex flex-col items-center">
        <div className="flex space-x-1 sm:space-x-1.5">
          {hoursStr.split("").map((d, idx) => (
            <FlipDigit key={`hour-${idx}`} digit={d} size={size} />
          ))}
        </div>
        {showLabels && (
          <span className="text-[10px] sm:text-xs tracking-[0.25em] uppercase mt-2.5 font-mono font-semibold text-[#d4af6a]/90 select-none">
            Hours
          </span>
        )}
      </div>

      <div className="flex flex-col items-center">
        <div
          className={cn(
            "flex items-center justify-center",
            separatorHeightClass[size]
          )}
        >
          <span className="font-mono font-bold text-xl sm:text-3xl md:text-4xl text-[#f0a83c] opacity-80 drop-shadow-[0_0_8px_rgba(240,168,60,0.55)] select-none">
            :
          </span>
        </div>
        {showLabels && (
          <span className="text-[10px] sm:text-xs mt-2.5 invisible select-none font-mono">
            _
          </span>
        )}
      </div>

      <div className="flex flex-col items-center">
        <div className="flex space-x-1 sm:space-x-1.5">
          {minsStr.split("").map((d, idx) => (
            <FlipDigit key={`minute-${idx}`} digit={d} size={size} />
          ))}
        </div>
        {showLabels && (
          <span className="text-[10px] sm:text-xs tracking-[0.25em] uppercase mt-2.5 font-mono font-semibold text-[#d4af6a]/90 select-none">
            Mins
          </span>
        )}
      </div>

      <div className="flex flex-col items-center">
        <div
          className={cn(
            "flex items-center justify-center",
            separatorHeightClass[size]
          )}
        >
          <span className="font-mono font-bold text-xl sm:text-3xl md:text-4xl text-[#f0a83c] opacity-80 drop-shadow-[0_0_8px_rgba(240,168,60,0.55)] select-none">
            :
          </span>
        </div>
        {showLabels && (
          <span className="text-[10px] sm:text-xs mt-2.5 invisible select-none font-mono">
            _
          </span>
        )}
      </div>

      <div className="flex flex-col items-center">
        <div className="flex space-x-1 sm:space-x-1.5">
          {secsStr.split("").map((d, idx) => (
            <FlipDigit key={`second-${idx}`} digit={d} size={size} />
          ))}
        </div>
        {showLabels && (
          <span className="text-[10px] sm:text-xs tracking-[0.25em] uppercase mt-2.5 font-mono font-semibold text-[#d4af6a]/90 select-none">
            Secs
          </span>
        )}
      </div>
    </div>
  );
}

async function fetchServerRemaining(targetMs: number) {
  const res = await fetch("/api/time", { cache: "no-store" });
  const { now } = (await res.json()) as { now: number };
  const diff = targetMs - now;
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, total: 0 };
  }
  const totalSec = Math.floor(diff / 1000);
  return {
    total: totalSec,
    days: Math.floor(totalSec / 86400),
    hours: Math.floor((totalSec % 86400) / 3600),
    minutes: Math.floor((totalSec % 3600) / 60),
    seconds: totalSec % 60,
  };
}

export default function CurtainWrapper({
  targetDate,
  marqueeTitle = SITE_CONFIG.curtain.marqueeTitle,
  marqueeSub = SITE_CONFIG.curtain.marqueeSub,
  doorsText = SITE_CONFIG.curtain.doorsText,
  songSrc = SITE_CONFIG.curtain.songSrc,
  songVolume = SITE_CONFIG.curtain.songVolume,
  redirectTo,
  showPreviewButton = SITE_CONFIG.curtain.showPreviewButton,
  children,
}: {
  targetDate?: string;
  marqueeTitle?: string;
  marqueeSub?: string;
  doorsText?: string;
  songSrc?: string;
  songVolume?: number;
  redirectTo?: string;
  showPreviewButton?: boolean;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const resolvedTarget = targetDate ? new Date(targetDate) : DEFAULT_TARGET_DATE;

  const [revealed, setRevealed] = useState(false);
  const [curtainGone, setCurtainGone] = useState(false);
  const [mounted, setMounted] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const leftCurtainRef = useRef<HTMLDivElement>(null);
  const rightCurtainRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const openingRef = useRef(false);
  const reducedMotionRef = useRef(false);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    setMounted(true);
  }, []);

  useEffect(() => {
    if (curtainGone) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [curtainGone]);

  useEffect(() => {
    if (curtainGone || !songSrc || !mounted) return;
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = songVolume;
    const playAudio = () => {
      audio.play().catch(() => {});
    };
    playAudio();
    window.addEventListener("pointerdown", playAudio, { once: true });
    return () => {
      window.removeEventListener("pointerdown", playAudio);
      audio.pause();
      audio.currentTime = 0;
    };
  }, [curtainGone, songSrc, songVolume, mounted]);

  const openCurtain = useCallback(() => {
    if (openingRef.current) return;
    openingRef.current = true;
    if (pollRef.current) {
      clearInterval(pollRef.current);
      pollRef.current = null;
    }

    const finish = () => {
      if (redirectTo) {
        router.push(redirectTo);
      } else {
        setRevealed(true);
        requestAnimationFrame(() => {
          if (reducedMotionRef.current) {
            setCurtainGone(true);
          } else {
            gsap.to(rootRef.current, {
              opacity: 0,
              duration: 0.6,
              delay: 0.15,
              ease: "power2.out",
              onComplete: () => setCurtainGone(true),
            });
          }
        });
      }
    };

    const leftEl = leftCurtainRef.current;
    const rightEl = rightCurtainRef.current;

    if (!reducedMotionRef.current && leftEl && rightEl) {
      if (audioRef.current && !audioRef.current.paused) {
        gsap.to(audioRef.current, {
          volume: 0,
          duration: 1.4,
          ease: "power1.in",
        });
      }
      gsap
        .timeline({ onComplete: finish })
        .to(contentRef.current, {
          opacity: 0,
          y: -18,
          duration: 0.45,
          ease: "power2.inOut",
        })
        .addLabel("open", "+=0.04")
        .fromTo(
          leftEl,
          {
            xPercent: 0,
            rotation: 0,
            scaleX: 1,
            scaleY: 1,
            transformOrigin: "top right",
            filter: "brightness(180%)",
          },
          {
            xPercent: -100,
            rotation: 20,
            scaleX: 0,
            scaleY: 2,
            filter: "brightness(100%)",
            duration: 2.4,
            ease: "power2.inOut",
            force3D: true,
          },
          "open"
        )
        .fromTo(
          rightEl,
          {
            xPercent: 0,
            rotation: 0,
            scaleX: 1,
            scaleY: 1,
            transformOrigin: "top left",
            filter: "brightness(180%)",
          },
          {
            xPercent: 100,
            rotation: -20,
            scaleX: 0,
            scaleY: 2,
            filter: "brightness(100%)",
            duration: 2.4,
            ease: "power2.inOut",
            force3D: true,
          },
          "open"
        )
        .to(
          backdropRef.current,
          { opacity: 0, duration: 0.8, ease: "power2.out" },
          "open+=0.5"
        );
    } else {
      finish();
    }
  }, [redirectTo, router]);

  useEffect(() => {
    if (curtainGone || !mounted) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.keyCode === 13 ||
        e.keyCode === 32 ||
        e.key === "Enter" ||
        e.key === " "
      ) {
        openCurtain();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [curtainGone, mounted, openCurtain]);

  useEffect(() => {
    if (curtainGone) return;
    let delayTimer: ReturnType<typeof setTimeout> | null = null;
    const minWaitDoneAt = Date.now() + 2000;

    const triggerWhenReady = () => {
      const waitMs = Math.max(0, minWaitDoneAt - Date.now());
      if (waitMs === 0) {
        openCurtain();
      } else if (!delayTimer) {
        delayTimer = setTimeout(() => {
          openCurtain();
        }, waitMs);
      }
    };

    const check = async () => {
      try {
        const res = await fetchServerRemaining(resolvedTarget.getTime());
        if (res.total <= 0) triggerWhenReady();
      } catch {
        if (resolvedTarget.getTime() <= Date.now()) triggerWhenReady();
      }
    };
    check();
    pollRef.current = setInterval(check, 1000);
    return () => {
      if (delayTimer) clearTimeout(delayTimer);
      if (pollRef.current) {
        clearInterval(pollRef.current);
        pollRef.current = null;
      }
    };
  }, [curtainGone, resolvedTarget, openCurtain]);

  const curtainOverlay = (
    <div className="showtime-root" ref={rootRef}>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Calistoga&family=Fraunces:ital,opsz,wght,SOFT,WONK@0,9..144,700,100,1;1,9..144,500,100,1&family=Outfit:wght@400;500;600;700&family=Syne:wght@700;800&display=swap"
      />
      {songSrc && <audio ref={audioRef} src={songSrc} loop preload="auto" />}
      <div ref={backdropRef}>
        <div className="vignette" />
        <div className="spotlight" />
        <div className="grain" />
      </div>
      {showPreviewButton && (
        <button
          type="button"
          className="preview-btn"
          onClick={openCurtain}
          aria-label="Preview curtain reveal"
        >
          <span>✨ Preview</span>
        </button>
      )}
      <div className="lock" id="scene">
        <div id="curtain" aria-hidden="true">
          <div className="left" ref={leftCurtainRef}>
            <div className="curtain-wave curtain-wave-left">
              <div className="curtain-texture" />
              <div className="curtain-velvet-color" />
              <div className="curtain-sheen" />
              <div className="curtain-floor-shadow" />
            </div>
          </div>
          <div className="right" ref={rightCurtainRef}>
            <div className="curtain-wave curtain-wave-right">
              <div className="curtain-texture" />
              <div className="curtain-velvet-color" />
              <div className="curtain-sheen" />
              <div className="curtain-floor-shadow" />
            </div>
          </div>
        </div>
        <div className="screen">
          <div className="lock-content" ref={contentRef}>
            <div className="deco-crown" aria-hidden="true">
              <span className="deco-bar" />
              <span className="deco-gem">◆</span>
              <span className="deco-bar" />
            </div>
            <h1 className="marquee-title">{marqueeTitle}</h1>
            <p className="marquee-sub">{marqueeSub}</p>
            <div className="flip-countdown-wrapper my-4 flex flex-col items-center w-full max-w-[100vw] overflow-visible">
              <div className="transform scale-[0.66] xs:scale-[0.76] sm:scale-90 md:scale-100 origin-center transition-transform">
                <FlipClock
                  countdown
                  targetDate={resolvedTarget}
                  size="lg"
                  showDays="always"
                  showLabels
                />
              </div>
              <div className="hero-caption mt-1 sm:mt-2">
                {SITE_CONFIG.curtain.countdownCaption}
              </div>
              {showPreviewButton && (
                <button
                  type="button"
                  className="curtain-preview-cta"
                  onClick={openCurtain}
                  aria-label="Open curtain preview"
                >
                  <span>✨ Open Curtain (Preview)</span>
                </button>
              )}
            </div>
            <div className="perforation" aria-hidden="true" />
            <p className="lock-foot">{doorsText}</p>
          </div>
        </div>
      </div>
      <style>{`
        .showtime-root {
          --bg: #120d0a;
          --bg-2: #1b140d;
          --cream: #f3e6cf;
          --amber: #f0a83c;
          --amber-glow: rgba(240, 168, 60, 0.55);
          --maroon: #6e1f24;
          --maroon-2: #8c2a30;
          --muted: #a8957a;
          --film: #241a10;
          --font-title: 'Maglite', 'Fraunces', Georgia, serif;
          --font-sub: 'Maglite', 'Fraunces', Georgia, serif;
          --font-sans: 'Outfit', -apple-system, sans-serif;
          --gold: #d4af6a;
          position: fixed;
          inset: 0;
          width: 100vw;
          height: 100vh;
          height: 100dvh;
          z-index: 999;
          background: radial-gradient(120% 90% at 50% 40%, var(--bg-2) 0%, var(--bg) 70%);
          color: var(--cream);
          font-family: var(--font-sans);
          -webkit-font-smoothing: antialiased;
          overflow: hidden;
          isolation: isolate;
        }
        .showtime-root * { box-sizing: border-box; }
        .showtime-root .vignette {
          position: absolute; inset: 0; z-index: 4; pointer-events: none;
          background: radial-gradient(120% 85% at 50% 42%, transparent 45%, rgba(0, 0, 0, 0.55) 100%);
        }
        .showtime-root .spotlight {
          position: absolute; top: -20%; left: -30%; width: 60%; height: 140%; z-index: 4; pointer-events: none;
          background: linear-gradient(100deg, transparent 0%, rgba(240, 168, 60, 0.05) 45%, rgba(240, 168, 60, 0.09) 50%, rgba(240, 168, 60, 0.05) 55%, transparent 100%);
          animation: showtime-sweep 9s ease-in-out infinite;
          mix-blend-mode: screen;
        }
        @keyframes showtime-sweep {
          0% { transform: translateX(0); }
          50% { transform: translateX(220%); }
          100% { transform: translateX(0); }
        }
        .showtime-root .grain {
          position: absolute; inset: 0; z-index: 5; pointer-events: none; opacity: 0.05; mix-blend-mode: overlay;
          background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>");
          background-size: 160px 160px;
        }
        .showtime-root .preview-btn {
          position: absolute; top: max(16px, env(safe-area-inset-top)); right: max(16px, env(safe-area-inset-right)); z-index: 1000;
          font-family: var(--font-sans); font-size: 12px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase;
          color: #f7dfa5; background: rgba(30, 20, 14, 0.75); border: 1px solid rgba(229, 195, 120, 0.45); border-radius: 999px;
          padding: 8px 18px; cursor: pointer; backdrop-filter: blur(8px);
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.4), 0 0 12px rgba(240, 168, 60, 0.15);
          display: inline-flex; align-items: center; gap: 6px; transition: all 0.25s ease;
        }
        .showtime-root .preview-btn:hover {
          background: rgba(229, 195, 120, 0.22); border-color: #f0a83c; color: #ffffff; transform: translateY(-1px) scale(1.02);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.6), 0 0 20px rgba(240, 168, 60, 0.4);
        }
        .showtime-root .curtain-preview-cta {
          margin-top: 14px; display: inline-flex; align-items: center; gap: 8px; font-family: var(--font-sans);
          font-size: 13px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: #fff4db;
          background: linear-gradient(135deg, rgba(140, 42, 48, 0.75) 0%, rgba(50, 15, 18, 0.85) 100%);
          border: 1px solid rgba(240, 168, 60, 0.5); border-radius: 999px; padding: 9px 24px; cursor: pointer;
          backdrop-filter: blur(6px); box-shadow: 0 6px 24px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.15);
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .showtime-root .curtain-preview-cta:hover {
          background: linear-gradient(135deg, rgba(180, 50, 60, 0.9) 0%, rgba(80, 20, 25, 0.95) 100%);
          border-color: #f7dfa5; transform: translateY(-2px) scale(1.03);
          box-shadow: 0 8px 30px rgba(240, 168, 60, 0.35), 0 0 18px rgba(240, 168, 60, 0.4); color: #ffffff;
        }
        .showtime-root .lock { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; overflow: hidden; padding: 0; }
        .showtime-root .screen { position: relative; z-index: 10; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; container-type: size; }
        .showtime-root #curtain { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 2; pointer-events: none; overflow: hidden; }
        .showtime-root #curtain .left, .showtime-root #curtain .right {
          position: absolute; top: 0; width: 50.15%; height: 100%; filter: brightness(180%); will-change: transform, filter; overflow: hidden; background-color: #1a060a;
        }
        .showtime-root #curtain .left { left: 0; transform-origin: top right; box-shadow: inset 24px 0 40px rgba(0, 0, 0, 0.5); }
        .showtime-root #curtain .right { left: 50%; transform-origin: top left; box-shadow: inset -24px 0 40px rgba(0, 0, 0, 0.5); }
        .showtime-root .curtain-wave { position: absolute; top: 0; height: 100%; transform-origin: top center; will-change: transform; pointer-events: none; }
        .showtime-root .curtain-wave-left { left: 0; width: 108%; animation: curtain-breeze-left 8s ease-in-out infinite; }
        .showtime-root .curtain-wave-right { left: -8%; width: 108%; animation: curtain-breeze-right 9.5s ease-in-out infinite; animation-delay: -3.8s; }
        @keyframes curtain-breeze-left {
          0%, 100% { transform: skewX(0deg) translateX(0) scaleY(1); }
          18% { transform: skewX(-1.1deg) translateX(-0.3%) scaleY(1.005); }
          38% { transform: skewX(0.6deg) translateX(0.2%) scaleY(0.998); }
          60% { transform: skewX(-1.4deg) translateX(-0.4%) scaleY(1.008); }
          82% { transform: skewX(0.4deg) translateX(0.1%) scaleY(1.002); }
        }
        @keyframes curtain-breeze-right {
          0%, 100% { transform: skewX(0deg) translateX(0) scaleY(1); }
          20% { transform: skewX(1.1deg) translateX(0.3%) scaleY(1.005); }
          42% { transform: skewX(-0.5deg) translateX(-0.2%) scaleY(0.998); }
          64% { transform: skewX(1.5deg) translateX(0.4%) scaleY(1.008); }
          85% { transform: skewX(-0.3deg) translateX(-0.1%) scaleY(1.002); }
        }
        .showtime-root #curtain .right .curtain-texture, .showtime-root #curtain .right .curtain-velvet-color { transform: scaleX(-1); }
        .showtime-root .curtain-texture {
          position: absolute; inset: 0; background-image: url("/curtain.svg"); background-size: cover; background-repeat: no-repeat;
          mix-blend-mode: overlay; opacity: 0.9; pointer-events: none;
        }
        .showtime-root .curtain-velvet-color {
          position: absolute; inset: 0;
          background: radial-gradient(130% 65% at 50% 10%, rgba(255, 255, 255, 0.22) 0%, transparent 60%),
            linear-gradient(180deg, rgba(0, 0, 0, 0.45) 0%, transparent 15%, transparent 75%, rgba(0, 0, 0, 0.75) 100%),
            repeating-linear-gradient(90deg, #3d070b 0px, #6e141a 22px, #9e1f26 48px, #bd2c34 58px, #6e141a 84px, #3d070b 106px);
          mix-blend-mode: multiply; pointer-events: none; animation: curtain-velvet-swell 8s ease-in-out infinite alternate;
        }
        @keyframes curtain-velvet-swell { 0%, 100% { filter: brightness(100%); } 50% { filter: brightness(107%); } }
        .showtime-root .curtain-sheen {
          position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 25%, rgba(255, 235, 205, 0.20) 0%, transparent 60%);
          mix-blend-mode: screen; pointer-events: none; animation: curtain-sheen-wave 7s ease-in-out infinite alternate;
        }
        @keyframes curtain-sheen-wave {
          0%, 100% { opacity: 0.16; transform: scale(1) translateY(0); }
          50% { opacity: 0.27; transform: scale(1.05) translateY(1.5%); }
        }
        .showtime-root .curtain-floor-shadow {
          position: absolute; bottom: 0; left: 0; right: 0; height: 80px;
          background: linear-gradient(0deg, rgba(0, 0, 0, 0.7) 0%, transparent 100%); pointer-events: none;
          animation: curtain-floor-sway 8.5s ease-in-out infinite alternate;
        }
        @keyframes curtain-floor-sway { 0%, 100% { opacity: 0.65; transform: scaleY(1); } 50% { opacity: 0.85; transform: scaleY(1.08); } }
        .showtime-root .lock-content {
          position: relative; z-index: 10; width: 100%; height: 100%; padding: 3cqh 0;
          display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center;
        }
        .showtime-root .deco-crown { display: flex; align-items: center; justify-content: center; gap: 12px; margin-bottom: 0.6cqh; opacity: 0.85; }
        .showtime-root .deco-crown .deco-bar { width: clamp(24px, 4cqw, 48px); height: 1px; background: linear-gradient(90deg, transparent, #dfb462); }
        .showtime-root .deco-crown .deco-bar:last-child { background: linear-gradient(90deg, #dfb462, transparent); }
        .showtime-root .deco-crown .deco-gem { font-size: 7px; color: #f7dfa5; }
        .showtime-root .marquee-title {
          font-family: var(--font-title); font-weight: 400; font-feature-settings: 'liga' 1, 'dlig' 1, 'calt' 1, 'swsh' 1;
          font-size: clamp(2.6rem, 7.5cqw, 5.2rem); letter-spacing: 0.015em; line-height: 1.05; color: #fff9f0;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.95), 0 0 20px rgba(240, 168, 60, 0.45), 0 0 50px rgba(240, 168, 60, 0.18);
          margin: 0; display: block; text-align: center; max-width: 96%; animation: showtime-title-in 1.1s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        @keyframes showtime-title-in {
          from { opacity: 0; transform: translateY(10px) scale(0.98); letter-spacing: 0.08em; }
          to { opacity: 1; transform: translateY(0) scale(1); letter-spacing: 0.015em; }
        }
        .showtime-root .marquee-sub {
          font-family: var(--font-sub); font-style: normal; font-weight: 400; font-feature-settings: 'liga' 1, 'dlig' 1, 'calt' 1;
          font-size: clamp(1.15rem, 2.5cqw, 1.55rem); letter-spacing: 0.03em; color: #eed8b0; margin: 0.9cqh 0 0;
          text-shadow: 0 1px 3px rgba(0, 0, 0, 0.9), 0 0 16px rgba(238, 216, 176, 0.25); max-width: 90%;
        }
        .showtime-root .flip-countdown-wrapper { position: relative; z-index: 15; margin-top: 2.2cqh; margin-bottom: 1cqh; display: flex; flex-direction: column; align-items: center; }
        .showtime-root .hero-caption {
          font-family: var(--font-sans); font-size: clamp(10.5px, 1.4cqw, 12px); font-weight: 600; letter-spacing: 0.3em;
          text-transform: uppercase; color: #e5c378; opacity: 0.95; margin-top: 16px; text-shadow: 0 1px 4px rgba(0, 0, 0, 0.95);
        }
        .showtime-root .perforation {
          width: min(200px, 45%); height: 1px; margin-top: 2.2cqh;
          background: linear-gradient(90deg, transparent 0%, rgba(229, 195, 120, 0.75) 40%, rgba(229, 195, 120, 0.75) 60%, transparent 100%);
          position: relative; opacity: 0.9;
        }
        .showtime-root .perforation::after {
          content: '◆'; position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%);
          font-size: 7px; color: #e5c378; background: #120d0a; padding: 0 6px;
        }
        .showtime-root .lock-foot {
          margin-top: 1.4cqh; font-family: var(--font-sans); font-size: clamp(9.5px, 1.3cqw, 11px); font-weight: 600;
          letter-spacing: 0.28em; color: #c49f5c; text-transform: uppercase; text-shadow: 0 1px 3px rgba(0, 0, 0, 0.95);
        }
        @media (max-width: 640px) {
          .showtime-root .lock-content { padding: 10px 0 14px; justify-content: flex-start; }
          .showtime-root .marquee-title { margin-top: auto; }
          .showtime-root .lock-foot { margin-bottom: auto; }
          .showtime-root .preview-btn { top: max(10px, env(safe-area-inset-top)); right: max(10px, env(safe-area-inset-right)); padding: 5px 11px; font-size: 11px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .showtime-root .curtain-wave, .showtime-root .curtain-sheen, .showtime-root .curtain-velvet-color,
          .showtime-root .curtain-floor-shadow, .showtime-root .spotlight, .showtime-root .marquee-title {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );

  return (
    <>
      {revealed && !redirectTo && children}
      {!curtainGone && mounted && createPortal(curtainOverlay, document.body)}
    </>
  );
}
