"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { PageFlip } from "page-flip";
import {
  Check,
  Copy,
  Download,
  Film,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Share2,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/customize";

const ACCENT_GOLD = "#6b5836";

function MeltingPlayerCard({
  src,
  alt = "Music Player Album Art",
  onPrev,
  onNext,
  className = "",
  sizes = "300px",
}: {
  src: string;
  alt?: string;
  title?: string;
  artist?: string;
  onPrev?: () => void;
  onNext?: () => void;
  className?: string;
  sizes?: string;
}) {
  const [playing, setPlaying] = useState(true);

  return (
    <div
      className={`relative select-none ${className}`}
      style={{
        aspectRatio: "449 / 805",
        filter:
          "drop-shadow(0 14px 28px rgba(0,0,0,0.18)) drop-shadow(0 4px 10px rgba(0,0,0,0.1))",
      }}
    >
      <div
        className="absolute overflow-hidden z-0 bg-[#1c1c1e]"
        style={{
          left: "6.68%",
          top: "3.85%",
          width: "86.64%",
          height: "42.73%",
          borderRadius: "5.5%",
        }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes={sizes}
          className={`object-cover transition-all duration-700 ease-out hover:scale-105 ${
            playing ? "brightness-100" : "brightness-85 contrast-95"
          }`}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.02) 40%, transparent 60%)",
          }}
        />
        {playing && (
          <div className="absolute top-2.5 right-2.5 bg-black/45 backdrop-blur-md px-1.5 py-1 rounded-full flex items-end gap-[1.5px] z-10 pointer-events-none">
            <div className="w-[2px] h-2.5 bg-white/90 rounded-full animate-[bounce_1s_infinite_100ms]" />
            <div className="w-[2px] h-3.5 bg-white/90 rounded-full animate-[bounce_0.8s_infinite_200ms]" />
            <div className="w-[2px] h-2 bg-white/90 rounded-full animate-[bounce_1.2s_infinite_150ms]" />
          </div>
        )}
      </div>

      <div className="absolute inset-0 z-10 pointer-events-none">
        <Image
          src="/frames/melting_player_frame.png"
          alt="Melting Player Frame"
          fill
          priority
          sizes={sizes}
          className="object-contain"
        />
      </div>

      <button
        type="button"
        data-no-flip="true"
        onPointerDown={(e) => e.stopPropagation()}
        onMouseDown={(e) => e.stopPropagation()}
        onTouchStart={(e) => e.stopPropagation()}
        onPointerUp={(e) => e.stopPropagation()}
        onMouseUp={(e) => e.stopPropagation()}
        onClick={(e) => {
          e.stopPropagation();
          onPrev?.();
        }}
        className="absolute z-20 cursor-pointer rounded-full hover:bg-white/10 active:scale-90 transition-all"
        style={{ left: "22%", top: "63%", width: "16%", height: "7%" }}
        aria-label="Previous track"
        title="Previous photo"
      />
      <button
        type="button"
        data-no-flip="true"
        onPointerDown={(e) => e.stopPropagation()}
        onMouseDown={(e) => e.stopPropagation()}
        onTouchStart={(e) => e.stopPropagation()}
        onPointerUp={(e) => e.stopPropagation()}
        onMouseUp={(e) => e.stopPropagation()}
        onClick={(e) => {
          e.stopPropagation();
          setPlaying((p) => !p);
        }}
        className="absolute z-20 cursor-pointer rounded-full hover:bg-white/10 active:scale-90 transition-all flex items-center justify-center"
        style={{ left: "44%", top: "62.5%", width: "14%", height: "8%" }}
        aria-label={playing ? "Pause playback" : "Play playback"}
        title={playing ? "Pause" : "Play"}
      >
        {!playing && (
          <div className="w-5 h-5 bg-white/95 rounded-full flex items-center justify-center shadow-md pointer-events-none">
            <svg viewBox="0 0 24 24" className="w-3 h-3 text-[#333333] fill-current ml-0.5 pointer-events-none">
              <path d="M8 5v14l11-7z" className="pointer-events-none" />
            </svg>
          </div>
        )}
      </button>
      <button
        type="button"
        data-no-flip="true"
        onPointerDown={(e) => e.stopPropagation()}
        onMouseDown={(e) => e.stopPropagation()}
        onTouchStart={(e) => e.stopPropagation()}
        onPointerUp={(e) => e.stopPropagation()}
        onMouseUp={(e) => e.stopPropagation()}
        onClick={(e) => {
          e.stopPropagation();
          onNext?.();
        }}
        className="absolute z-20 cursor-pointer rounded-full hover:bg-white/10 active:scale-90 transition-all"
        style={{ left: "64%", top: "63%", width: "16%", height: "7%" }}
        aria-label="Next track"
        title="Next photo"
      />
    </div>
  );
}

function FilmstripFrame({
  src,
  alt = "Filmstrip",
  className = "",
  orientation = "horizontal",
}: {
  src: string;
  alt?: string;
  className?: string;
  orientation?: "horizontal" | "vertical";
}) {
  const isHoriz = orientation === "horizontal";
  return (
    <div
      className={`relative bg-black p-1 shadow-md rounded-[1px] select-none ${className}`}
      style={{
        display: "flex",
        flexDirection: isHoriz ? "column" : "row",
        justifyContent: "space-between",
      }}
    >
      <div className={`flex ${isHoriz ? "justify-around py-0.5" : "flex-col justify-around px-0.5"} overflow-hidden`}>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="w-1.5 h-1.5 bg-white/90 rounded-[0.5px] mx-0.5" />
        ))}
      </div>
      <div className="relative aspect-[16/10] w-full bg-[#18181b] overflow-hidden my-0.5">
        <Image src={src} alt={alt} fill priority className="object-cover" sizes="180px" />
      </div>
      <div className={`flex ${isHoriz ? "justify-around py-0.5" : "flex-col justify-around px-0.5"} overflow-hidden`}>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="w-1.5 h-1.5 bg-white/90 rounded-[0.5px] mx-0.5" />
        ))}
      </div>
    </div>
  );
}

function PageToc() {
  const items = SITE_CONFIG.section4Magazine.tocItems;
  return (
    <div className="relative w-full h-full bg-[#faf8f4] text-[#1c1917] p-4 flex select-none overflow-hidden font-sans">
      <div className="absolute inset-0 bg-[#e7e0d3]/15 pointer-events-none" />
      <div className="w-11 flex items-center justify-center border-r border-[#1c1917]/20 pr-2 mr-3">
        <span
          className="text-[18px] font-bold tracking-[0.26em] uppercase text-[#1c1917] whitespace-nowrap rotate-[-90deg]"
          style={{ fontFamily: "'Bodoni Moda', serif" }}
        >
          TABLE CONTENTS
        </span>
      </div>
      <div className="flex-1 flex flex-col justify-between py-1">
        {items.map((item, idx) => (
          <div key={idx} className="border-b border-[#1c1917]/10 pb-1">
            <div className="flex items-baseline gap-2.5">
              <span
                className="font-mono text-[13px] font-medium tracking-tight text-[#6b5836]"
                style={{ fontFamily: "'Bodoni Moda', serif" }}
              >
                {item.num}
              </span>
              <span
                className="text-[10px] font-bold tracking-[0.06em] text-[#1c1917] uppercase"
                style={{ fontFamily: "'Bodoni Moda', serif" }}
              >
                {item.title}
              </span>
            </div>
            <p className="text-[7.5px] text-[#57534e] italic tracking-wide ml-6 -mt-0.5">
              {item.sub}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function PageEditorialGrid() {
  const imgs = SITE_CONFIG.section4Magazine.editorialImages;
  return (
    <div className="relative w-full h-full bg-[#faf8f4] p-3 flex flex-col gap-1.5 select-none overflow-hidden">
      <div className="flex gap-1.5 h-[30%]">
        <div className="relative w-[62%] h-full bg-[#e7e5e4] shadow-sm overflow-hidden">
          <Image src={imgs[0]} alt="Memory 1" fill priority className="object-cover object-center" sizes="220px" />
        </div>
        <div className="relative w-[38%] h-full bg-[#e7e5e4] shadow-sm overflow-hidden">
          <Image src={imgs[1]} alt="Memory 2" fill priority className="object-cover object-top" sizes="150px" />
        </div>
      </div>
      <div className="flex gap-1.5 h-[28%]">
        <div className="relative w-[48%] h-full bg-[#e7e5e4] shadow-sm overflow-hidden">
          <Image src={imgs[2]} alt="Memory 3" fill priority className="object-cover object-top" sizes="180px" />
        </div>
        <div className="relative w-[52%] h-full bg-[#e7e5e4] shadow-sm overflow-hidden">
          <Image src={imgs[3]} alt="Memory 4" fill priority className="object-cover object-center" sizes="180px" />
        </div>
      </div>
      <div className="flex gap-1.5 h-[23%]">
        <div className="relative w-[50%] h-full bg-[#e7e5e4] shadow-sm overflow-hidden">
          <Image src={imgs[4]} alt="Memory 5" fill priority className="object-cover object-top" sizes="180px" />
        </div>
        <div className="relative w-[50%] h-full bg-[#e7e5e4] shadow-sm overflow-hidden">
          <Image src={imgs[5]} alt="Memory 6" fill priority className="object-cover object-top" sizes="180px" />
        </div>
      </div>
      <div className="relative w-full h-[19%] bg-[#e7e5e4] shadow-sm overflow-hidden">
        <Image src={imgs[6]} alt="Full Panorama" fill priority className="object-cover object-center" sizes="380px" />
      </div>
    </div>
  );
}

function PageWhosThatGirl() {
  const cfg = SITE_CONFIG.section4Magazine.whosThatGirl;
  return (
    <div className="relative w-full h-full bg-[#faf8f4] text-[#1c1917] p-4 flex select-none overflow-hidden font-sans">
      <div className="relative w-[44%] h-full bg-[#e7e5e4] shadow-md rounded-[1px] overflow-hidden border border-[#1c1917]/10">
        <Image src={cfg.image} alt="Who's that girl" fill priority className="object-cover object-top" sizes="180px" />
      </div>
      <div className="w-[56%] pl-4 flex flex-col justify-between py-1">
        <div>
          <span className="text-[7.5px] font-mono tracking-[0.25em] text-[#78716c] uppercase block">
            SPOTLIGHT
          </span>
          <div className="mt-1">
            <h2
              className="text-[32px] font-medium tracking-tight uppercase leading-[0.88] text-[#1c1917]"
              style={{ fontFamily: "'Bodoni Moda', serif" }}
            >
              Who’s
            </h2>
            <span
              className="text-[28px] font-normal leading-none block -mt-0.5"
              style={{
                fontFamily: "'Aesthetic Script', 'Playfair Display', cursive",
                color: ACCENT_GOLD,
              }}
            >
              that girl?
            </span>
          </div>
          <div className="h-[0.5px] w-full bg-[#1c1917]/15 my-2" />
          <div className="space-y-2 text-[#44403c]">
            <p className="text-[9.5px] leading-[1.45] text-justify font-sans">{cfg.paragraph1}</p>
            <p className="text-[9.5px] leading-[1.45] text-justify font-sans">{cfg.paragraph2}</p>
          </div>
        </div>
        <div className="border-t border-[#1c1917]/15 pt-2 flex items-center justify-between">
          <span className="text-[7px] font-mono tracking-wider uppercase text-[#78716c]">
            EDITION NO. BIRTHDAY
          </span>
          <span
            className="text-[8px] font-bold tracking-widest uppercase text-[#6b5836]"
            style={{ fontFamily: "'Bodoni Moda', serif" }}
          >
            {cfg.footerRight}
          </span>
        </div>
      </div>
    </div>
  );
}

function IgHeart({ filled = true, className = "w-3 h-3" }: { filled?: boolean; className?: string }) {
  return filled ? (
    <svg viewBox="0 0 24 24" className={`${className} text-[#ff3040] fill-[#ff3040] shrink-0`} aria-hidden="true">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" className={`${className} text-[#262626] shrink-0`} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function IgComment({ className = "w-3 h-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} text-[#262626] shrink-0`} fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.656 17.008a9.993 9.993 0 1 0-3.59 3.615L22 22Z" />
    </svg>
  );
}

function IgSend({ className = "w-3 h-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} text-[#262626] shrink-0`} fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  );
}

function IgDots({ count = 3, activeIndex = 1, dotClass = "w-1 h-1", activeDotClass = "w-1.5 h-1.5" }) {
  return (
    <div className="flex items-center justify-center gap-[3px]">
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className={`rounded-full transition-all duration-200 ${
            i === activeIndex ? `${activeDotClass} bg-[#0095f6]` : `${dotClass} bg-[#dbdbdb]`
          }`}
        />
      ))}
    </div>
  );
}

function IgBookmark({ saved = false, className = "w-3 h-3" }: { saved?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} text-[#262626] shrink-0 ${saved ? "fill-[#262626]" : ""}`} fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function IgMore({ className = "w-3 h-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} text-[#262626] shrink-0`} fill="currentColor" aria-hidden="true">
      <circle cx="5" cy="12" r="1.6" />
      <circle cx="12" cy="12" r="1.6" />
      <circle cx="19" cy="12" r="1.6" />
    </svg>
  );
}

function IgAvatar({ src, alt = "Avatar", size = "w-4 h-4" }: { src: string; alt?: string; size?: string }) {
  return (
    <div className={`${size} rounded-full overflow-hidden relative shrink-0 ring-1 ring-black/10 bg-zinc-200`}>
      <Image src={src} alt={alt} fill className="object-cover" sizes="40px" />
    </div>
  );
}

function PageInstagramQueen() {
  const posts = SITE_CONFIG.section4Magazine.instagramPosts;
  const [liked, setLiked] = useState<Record<number, boolean>>({ 0: true, 1: true, 2: true, 3: true });
  const [saved, setSaved] = useState<Record<number, boolean>>({});
  const [mode, setMode] = useState<"grid" | "featured" | "player">("grid");
  const [activeIdx, setActiveIdx] = useState(2);

  const displayName = SITE_CONFIG.person.name;
  const currentPost = posts[activeIdx] || posts[0];
  const fmtLikes = (n: number, isLiked: boolean) => (isLiked ? n : n - 1).toLocaleString("en-US");

  return (
    <div className="relative w-full h-full bg-[#faf8f4] text-[#1c1917] p-2.5 select-none overflow-hidden flex flex-col justify-between font-sans">
      <div className="flex items-center justify-between border-b border-[#1c1917]/15 pb-1 px-0.5 shrink-0">
        <div>
          <h2
            className="text-[23px] font-normal text-[#1c1917] leading-none"
            style={{ fontFamily: "'Aesthetic Script', 'Playfair Display', cursive", color: ACCENT_GOLD }}
          >
            Instagram girl
          </h2>
          <span className="text-[6.5px] font-mono tracking-widest text-[#78716c] uppercase block mt-0.5">
            @{SITE_CONFIG.person.instagramHandle} • {SITE_CONFIG.person.followersText}
          </span>
        </div>
        <div className="flex items-center gap-1 bg-[#1c1917]/5 p-0.5 rounded-full border border-[#1c1917]/10">
          {(["grid", "featured", "player"] as const).map((m) => (
            <button
              key={m}
              type="button"
              data-no-flip="true"
              onPointerDown={(e) => e.stopPropagation()}
              onMouseDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                setMode(m);
              }}
              className={`text-[7px] px-1.5 py-0.5 rounded-full transition-all font-medium cursor-pointer ${
                mode === m ? "bg-white text-[#1c1917] shadow-xs" : "text-[#78716c] hover:text-[#1c1917]"
              }`}
            >
              {m === "grid" ? "⊞ Grid" : m === "featured" ? "▢ Insta" : "♫ Player"}
            </button>
          ))}
        </div>
      </div>

      {mode === "grid" ? (
        <div className="grid grid-cols-2 gap-1.5 my-auto flex-1 items-center py-1">
          {posts.map((post, idx) => {
            const isLiked = liked[idx] !== false;
            const isSaved = saved[idx] === true;
            return (
              <div
                key={idx}
                data-no-flip="true"
                role="button"
                onPointerDown={(e) => e.stopPropagation()}
                onMouseDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIdx(idx);
                  setMode("featured");
                }}
                className="bg-white rounded-[10px] shadow-[0_2px_8px_rgba(0,0,0,0.06),0_1px_2px_rgba(0,0,0,0.04)] border border-neutral-200/90 p-1.5 flex flex-col justify-between cursor-pointer transition-all duration-200 hover:shadow-[0_4px_14px_rgba(0,0,0,0.12)] hover:-translate-y-0.5 group"
              >
                <div className="flex items-center justify-between px-0.5 mb-1">
                  <div className="flex items-center gap-1 min-w-0">
                    <IgAvatar src={post.img} alt={displayName} size="w-3.5 h-3.5" />
                    <span className="text-[7px] font-semibold text-[#262626] leading-none truncate">
                      {displayName}
                    </span>
                  </div>
                  <IgMore className="w-2.5 h-2.5 opacity-60 group-hover:opacity-100 transition-opacity pointer-events-none" />
                </div>
                <div className="relative aspect-[1/0.82] w-full bg-[#f2f2f2] rounded-[3px] overflow-hidden border border-black/[0.06]">
                  <Image
                    src={post.img}
                    alt={post.caption}
                    fill
                    priority
                    className="object-cover transition-transform duration-300 group-hover:scale-105 pointer-events-none"
                    sizes="160px"
                  />
                </div>
                <div className="px-0.5 pt-1">
                  <div className="flex items-center justify-between mb-0.5">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        data-no-flip="true"
                        onPointerDown={(e) => e.stopPropagation()}
                        onMouseDown={(e) => e.stopPropagation()}
                        onClick={(e) => {
                          e.stopPropagation();
                          setLiked((p) => ({ ...p, [idx]: !p[idx] }));
                        }}
                        className="hover:scale-120 active:scale-90 transition-transform cursor-pointer"
                        aria-label="Like post"
                      >
                        <IgHeart filled={isLiked} className="w-2.5 h-2.5 pointer-events-none" />
                      </button>
                      <button
                        type="button"
                        data-no-flip="true"
                        onPointerDown={(e) => e.stopPropagation()}
                        onMouseDown={(e) => e.stopPropagation()}
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveIdx(idx);
                          setMode("featured");
                        }}
                        className="hover:scale-120 active:scale-90 transition-transform cursor-pointer"
                        aria-label="Comment"
                      >
                        <IgComment className="w-2.5 h-2.5 pointer-events-none" />
                      </button>
                      <button
                        type="button"
                        data-no-flip="true"
                        onPointerDown={(e) => e.stopPropagation()}
                        onMouseDown={(e) => e.stopPropagation()}
                        onClick={(e) => e.stopPropagation()}
                        className="hover:scale-120 active:scale-90 transition-transform cursor-pointer"
                        aria-label="Share"
                      >
                        <IgSend className="w-2.5 h-2.5 pointer-events-none" />
                      </button>
                    </div>
                    <IgDots count={3} activeIndex={1} dotClass="w-[2.5px] h-[2.5px]" activeDotClass="w-[3.5px] h-[3.5px]" />
                    <button
                      type="button"
                      data-no-flip="true"
                      onPointerDown={(e) => e.stopPropagation()}
                      onMouseDown={(e) => e.stopPropagation()}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSaved((p) => ({ ...p, [idx]: !p[idx] }));
                      }}
                      className="hover:scale-120 active:scale-90 transition-transform cursor-pointer"
                      aria-label="Save post"
                    >
                      <IgBookmark saved={isSaved} className="w-2.5 h-2.5 pointer-events-none" />
                    </button>
                  </div>
                  <p className="text-[6px] font-semibold text-[#262626] leading-none mb-0.5">
                    {fmtLikes(post.likes, isLiked)} likes
                  </p>
                  <p className="text-[5.5px] text-[#262626] leading-tight truncate">
                    <span className="font-semibold text-[#262626] mr-1">{displayName}</span>
                    {post.caption}
                  </p>
                  <p className="text-[5px] text-[#8e8e8e] leading-none mt-0.5">
                    View all {post.comments} comments
                  </p>
                  <p className="text-[4.5px] text-[#8e8e8e] uppercase tracking-[0.06em] leading-none mt-0.5">
                    {post.time}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      ) : mode === "featured" ? (
        <div className="flex-1 flex flex-col justify-center items-center my-auto w-full px-1">
          <div className="w-full max-w-[325px] bg-white rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.12),0_2px_8px_rgba(0,0,0,0.06)] border border-neutral-200/90 p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between px-1 mb-2">
              <div className="flex items-center gap-2">
                <IgAvatar src={currentPost.img} alt={displayName} size="w-7 h-7" />
                <div className="flex flex-col">
                  <span className="text-[11.5px] font-semibold text-[#262626] leading-tight">{displayName}</span>
                  <span className="text-[8px] text-[#8e8e8e] leading-none mt-0.5">Original audio</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[8.5px] font-mono text-[#78716c] bg-zinc-100 px-1.5 py-0.5 rounded-full">
                  {activeIdx + 1}/{posts.length}
                </span>
                <IgMore className="w-4 h-4 cursor-pointer text-[#262626]" />
              </div>
            </div>
            <div className="relative aspect-square w-full bg-[#f2f2f2] rounded-[4px] overflow-hidden border border-black/[0.06] group">
              <Image src={currentPost.img} alt={currentPost.caption} fill priority className="object-cover" sizes="340px" />
              {activeIdx > 0 && (
                <button
                  type="button"
                  data-no-flip="true"
                  onPointerDown={(e) => e.stopPropagation()}
                  onMouseDown={(e) => e.stopPropagation()}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIdx((i) => Math.max(0, i - 1));
                  }}
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white/85 hover:bg-white text-black shadow-md flex items-center justify-center text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                  aria-label="Previous photo"
                >
                  ‹
                </button>
              )}
              {activeIdx < posts.length - 1 && (
                <button
                  type="button"
                  data-no-flip="true"
                  onPointerDown={(e) => e.stopPropagation()}
                  onMouseDown={(e) => e.stopPropagation()}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIdx((i) => Math.min(posts.length - 1, i + 1));
                  }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white/85 hover:bg-white text-black shadow-md flex items-center justify-center text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                  aria-label="Next photo"
                >
                  ›
                </button>
              )}
            </div>
            <div className="px-1 pt-2.5">
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    data-no-flip="true"
                    onPointerDown={(e) => e.stopPropagation()}
                    onMouseDown={(e) => e.stopPropagation()}
                    onClick={(e) => {
                      e.stopPropagation();
                      setLiked((p) => ({ ...p, [activeIdx]: !p[activeIdx] }));
                    }}
                    className="hover:scale-120 active:scale-90 transition-transform p-0.5 cursor-pointer"
                    aria-label="Like photo"
                  >
                    <IgHeart filled={liked[activeIdx] !== false} className="w-5 h-5 pointer-events-none" />
                  </button>
                  <IgComment className="w-5 h-5" />
                  <IgSend className="w-5 h-5" />
                </div>
                <IgDots count={posts.length} activeIndex={activeIdx} dotClass="w-[5px] h-[5px]" activeDotClass="w-[6px] h-[6px]" />
                <button
                  type="button"
                  data-no-flip="true"
                  onPointerDown={(e) => e.stopPropagation()}
                  onMouseDown={(e) => e.stopPropagation()}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSaved((p) => ({ ...p, [activeIdx]: !p[activeIdx] }));
                  }}
                  className="hover:scale-120 active:scale-90 transition-transform p-0.5 cursor-pointer"
                  aria-label="Bookmark photo"
                >
                  <IgBookmark saved={saved[activeIdx] === true} className="w-5 h-5 pointer-events-none" />
                </button>
              </div>
              <p className="text-[10px] font-semibold text-[#262626] leading-tight mb-1">
                {fmtLikes(currentPost.likes, liked[activeIdx] !== false)} likes
              </p>
              <p className="text-[9.5px] text-[#262626] leading-snug">
                <span className="font-semibold text-[#262626] mr-1.5">{displayName}</span>
                {currentPost.caption}
              </p>
              <p className="text-[8.5px] text-[#8e8e8e] leading-tight mt-1">
                View all {currentPost.comments} comments
              </p>
              <p className="text-[7.5px] text-[#8e8e8e] uppercase tracking-[0.08em] leading-tight mt-1">
                {currentPost.time}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col justify-center items-center my-auto w-full px-2 py-1">
          <div className="w-[235px]">
            <MeltingPlayerCard
              src={currentPost.img}
              alt={currentPost.caption}
              onPrev={() => setActiveIdx((i) => (i > 0 ? i - 1 : posts.length - 1))}
              onNext={() => setActiveIdx((i) => (i < posts.length - 1 ? i + 1 : 0))}
            />
          </div>
        </div>
      )}

      <div className="text-center pt-1 border-t border-[#1c1917]/10 flex items-center justify-between px-1">
        <span className="text-[7px] italic text-[#78716c] font-serif">
          Always photogenic, endlessly iconic
        </span>
        {mode !== "grid" && (
          <button
            type="button"
            data-no-flip="true"
            onPointerDown={(e) => e.stopPropagation()}
            onMouseDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              setMode("grid");
            }}
            className="text-[7.5px] font-semibold text-[#6b5836] hover:underline cursor-pointer"
          >
            ← Back to 4-Post Feed
          </button>
        )}
      </div>
    </div>
  );
}

function PageThingsAboutHer() {
  const cfg = SITE_CONFIG.section4Magazine.thingsAboutHer;
  return (
    <div className="relative w-full h-full bg-[#faf8f4] text-[#1c1917] p-5 select-none overflow-hidden flex flex-col justify-between">
      <div className="text-center border-b border-[#1c1917]/15 pb-2">
        <span className="text-[8px] font-mono tracking-[0.25em] text-[#78716c] uppercase block">
          CHAPTER 01
        </span>
        <div className="mt-1">
          <span
            className="text-[14px] tracking-[0.14em] uppercase text-[#44403c] block font-light"
            style={{ fontFamily: "'Bodoni Moda', serif" }}
          >
            THINGS ABOUT
          </span>
          <h2
            className="text-[34px] font-normal tracking-[-0.03em] uppercase leading-none mt-0.5"
            style={{ fontFamily: "'Bodoni Moda', serif", color: ACCENT_GOLD }}
          >
            {SITE_CONFIG.person.nameUpper}
          </h2>
        </div>
        <div className="flex items-center justify-center gap-2 mt-2">
          <div className="h-[0.5px] w-8 bg-[#1c1917]/20" />
          <span className="text-[7px] tracking-[0.2em] font-medium text-[#78716c] uppercase">
            {cfg.subtitle}
          </span>
          <div className="h-[0.5px] w-8 bg-[#1c1917]/20" />
        </div>
      </div>

      <div className="flex gap-4 my-auto h-[68%]">
        <div className="relative w-[52%] h-full bg-[#e7e5e4] shadow-md rounded-[1px] overflow-hidden">
          <Image src={cfg.heroImage} alt="Hero" fill priority className="object-cover object-top" sizes="200px" />
        </div>
        <div className="w-[48%] flex flex-col justify-between">
          <div>
            <span
              className="text-[44px] leading-none block -mb-3 opacity-60"
              style={{ fontFamily: "'Bodoni Moda', serif", color: ACCENT_GOLD }}
            >
              “
            </span>
            <p
              className="text-[12px] italic leading-[1.35] text-[#292524] font-medium"
              style={{ fontFamily: "'Bodoni Moda', Georgia, serif" }}
            >
              {cfg.quote}
            </p>
          </div>
          <div className="relative bg-white p-1 pb-3 shadow-md rounded-[1px] rotate-[3deg] border border-black/5 mt-auto">
            <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-8 h-3 bg-[#d6d3d1]/80 shadow-xs rotate-[-2deg]" />
            <div className="relative aspect-square w-full bg-[#f5f5f4] overflow-hidden">
              <Image src={cfg.miniImage} alt="Mini" fill priority className="object-cover object-top" sizes="120px" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PageTwelveTraits() {
  const cfg = SITE_CONFIG.section4Magazine;
  return (
    <div className="relative w-full h-full bg-[#faf8f4] text-[#1c1917] p-3 select-none overflow-hidden flex gap-2">
      <div className="w-[64%] flex gap-2 justify-between py-1">
        <div className="w-[49%] flex flex-col justify-between">
          {cfg.twelveAdoredTraitsLeft.map((item, idx) => (
            <div key={idx} className="border-b border-[#1c1917]/10 pb-1">
              <span className="font-mono text-[9px] font-bold text-[#6b5836] block">{item.num}</span>
              <span className="text-[7.5px] font-bold tracking-wider uppercase text-[#1c1917] block leading-tight">
                {item.t}
              </span>
              <span className="text-[6.5px] text-[#78716c] block leading-tight">{item.d}</span>
            </div>
          ))}
        </div>
        <div className="w-[49%] flex flex-col justify-between">
          {cfg.twelveAdoredTraitsRight.map((item, idx) => (
            <div key={idx} className="border-b border-[#1c1917]/10 pb-1">
              <span className="font-mono text-[9px] font-bold text-[#6b5836] block">{item.num}</span>
              <span className="text-[7.5px] font-bold tracking-wider uppercase text-[#1c1917] block leading-tight">
                {item.t}
              </span>
              <span className="text-[6.5px] text-[#78716c] block leading-tight">{item.d}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="w-[36%] flex flex-col justify-between gap-1 py-1">
        {cfg.twelveAdoredThumbs.map((src, idx) => (
          <div key={idx} className="relative w-full aspect-[4/3] bg-[#e7e5e4] shadow-xs rounded-[1px] overflow-hidden">
            <Image src={src} alt={`Thumb ${idx}`} fill priority className="object-cover object-center" sizes="120px" />
          </div>
        ))}
      </div>
    </div>
  );
}

function PageFiveReasons() {
  const reasons = SITE_CONFIG.section4Magazine.fiveReasons;
  return (
    <div className="relative w-full h-full bg-[#faf8f4] text-[#1c1917] p-4 select-none overflow-hidden flex flex-col justify-between">
      <div className="border-b border-[#1c1917]/15 pb-1.5">
        <h2 className="text-[26px] font-medium tracking-tight text-[#1c1917] leading-none" style={{ fontFamily: "'Bodoni Moda', serif" }}>
          5 reasons you own my heart..
        </h2>
        <span
          className="text-[15px] font-normal block mt-0.5"
          style={{ fontFamily: "'Aesthetic Script', 'Playfair Display', cursive", color: ACCENT_GOLD }}
        >
          5 reasons why you are the love of my life
        </span>
      </div>
      <div className="my-auto space-y-2">
        {reasons.map((item, idx) => (
          <div key={idx} className="flex items-center gap-3 border-b border-[#1c1917]/10 pb-1.5">
            <div className="relative w-9 h-11 bg-[#e7e5e4] rounded-[1px] shadow-xs overflow-hidden shrink-0 border border-black/10">
              <Image src={item.img} alt={`Reason ${item.num}`} fill priority className="object-cover" sizes="50px" />
            </div>
            <div className="flex-1">
              <div className="flex items-baseline gap-1.5">
                <span className="font-mono text-[9px] font-bold text-[#6b5836]">{item.num}.</span>
                <span className="text-[8px] font-bold tracking-wider uppercase text-[#1c1917]">{item.title}</span>
              </div>
              <p className="text-[7.5px] text-[#57534e] leading-tight mt-0.5">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="text-right border-t border-[#1c1917]/15 pt-1">
        <span className="text-[8px] font-mono tracking-widest text-[#78716c] uppercase">
          FOREVER YOURS · ALL MY LOVE ♡
        </span>
      </div>
    </div>
  );
}

function PagePortraitSpotlight() {
  const cfg = SITE_CONFIG.section4Magazine.portraitSpotlight;
  return (
    <div className="relative w-full h-full bg-[#f6f2ea] text-[#1c1917] p-5 select-none overflow-hidden flex flex-col items-center justify-between">
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(#d6c7b2 1.5px, transparent 1.5px), radial-gradient(#d6c7b2 1.5px, #f6f2ea 1.5px)",
          backgroundSize: "24px 24px",
          backgroundPosition: "0 0, 12px 12px",
        }}
      />
      <div className="text-center relative z-10">
        <span className="text-[7.5px] font-mono tracking-[0.25em] text-[#78716c] uppercase block">
          PORTRAIT SPOTLIGHT
        </span>
        <h3
          className="text-[20px] tracking-[0.1em] uppercase text-[#1c1917] font-normal mt-0.5"
          style={{ fontFamily: "'Bodoni Moda', serif" }}
        >
          {SITE_CONFIG.person.nameUpper}
        </h3>
      </div>
      <div className="relative z-10 bg-white p-2.5 pb-6 shadow-2xl rounded-[1px] rotate-[-2deg] border border-black/10 w-[78%]">
        <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-3.5 bg-[#e7e5e4]/90 shadow-xs rotate-[1deg]" />
        <div className="relative aspect-[4/5] w-full bg-[#e7e5e4] overflow-hidden">
          <Image src={cfg.image} alt="Portrait" fill priority className="object-cover object-top" sizes="260px" />
        </div>
        <div className="text-center mt-2.5">
          <p
            className="text-[20px] font-normal text-[#1c1917] leading-none"
            style={{ fontFamily: "'Aesthetic Script', 'Playfair Display', cursive", color: ACCENT_GOLD }}
          >
            {cfg.captionScript}
          </p>
          <span className="text-[7px] text-zinc-500 tracking-wider font-mono block mt-1 uppercase">
            {cfg.subCaption}
          </span>
        </div>
      </div>
      <div className="relative z-10 text-center">
        <span className="text-[7.5px] italic text-[#78716c] font-serif">{cfg.footer}</span>
      </div>
    </div>
  );
}

function PageFavouriteMemory() {
  const cfg = SITE_CONFIG.section4Magazine.favouriteMemory;
  return (
    <div className="relative w-full h-full bg-[#faf8f4] text-[#1c1917] p-4 select-none overflow-hidden flex flex-col justify-between">
      <div>
        <span className="text-[8px] font-mono tracking-[0.25em] text-[#78716c] uppercase block">
          CHAPTER 02
        </span>
        <div className="mt-0.5">
          <h2 className="text-[28px] font-normal tracking-[-0.02em] uppercase leading-none" style={{ fontFamily: "'Bodoni Moda', serif" }}>
            FAVOURITE
          </h2>
          <span className="text-[22px] italic leading-none block -mt-0.5" style={{ fontFamily: "'Bodoni Moda', Georgia, serif", color: ACCENT_GOLD }}>
            Memory Of Us
          </span>
        </div>
        <div className="border-t border-b border-[#1c1917]/15 py-0.5 mt-1 text-center">
          <span className="text-[6.5px] tracking-[0.16em] uppercase text-[#78716c] font-medium block">
            EVERY MOMENT WITH YOU BECOMES MY GREATEST TREASURE
          </span>
        </div>
      </div>
      <div className="flex items-center justify-center my-auto py-1">
        <div className="w-[195px]">
          <MeltingPlayerCard src={cfg.playerImage} alt="Favourite Memory" artist={cfg.playerSubtitle} />
        </div>
      </div>
      <div className="border-t border-[#1c1917]/15 pt-1.5">
        <p className="text-[8.5px] text-[#44403c] leading-[1.35] text-justify tracking-wide">
          {cfg.description}
        </p>
      </div>
    </div>
  );
}

function PageStoryGrid() {
  const imgs = SITE_CONFIG.section4Magazine.photoGridImages;
  return (
    <div className="relative w-full h-full bg-[#faf8f4] text-[#1c1917] p-3.5 select-none overflow-hidden flex flex-col justify-between">
      <div className="flex gap-2 h-[31%]">
        <div className="w-[32%] bg-white p-2 shadow-xs border border-[#1c1917]/10 flex flex-col justify-between">
          <span className="font-mono text-[10px] font-bold text-[#6b5836]">01</span>
          <span className="text-[8px] font-bold uppercase tracking-wider text-[#1c1917] leading-tight">THE DAY WE BEGAN</span>
          <span className="text-[6.5px] text-[#78716c] leading-tight">When you first stole my heart</span>
        </div>
        <div className="w-[68%] relative bg-[#e7e5e4] shadow-sm overflow-hidden">
          <Image src={imgs[0]} alt="Memory 1" fill priority className="object-cover object-center" sizes="240px" />
        </div>
      </div>
      <div className="flex gap-2 h-[31%]">
        <div className="w-[28%] relative bg-[#e7e5e4] shadow-sm overflow-hidden">
          <Image src={imgs[1]} alt="Memory 2" fill priority className="object-cover object-top" sizes="120px" />
        </div>
        <div className="w-[44%] bg-white p-2 shadow-xs border border-[#1c1917]/10 flex flex-col justify-between">
          <span className="font-mono text-[10px] font-bold text-[#6b5836]">02 & 03</span>
          <span className="text-[8px] font-bold uppercase tracking-wider text-[#1c1917] leading-tight">SWEET TALKS & SMILES</span>
          <span className="text-[6.5px] text-[#78716c] leading-tight">Laughing together for hours</span>
        </div>
        <div className="w-[28%] relative bg-[#e7e5e4] shadow-sm overflow-hidden">
          <Image src={imgs[2]} alt="Memory 3" fill priority className="object-cover object-top" sizes="120px" />
        </div>
      </div>
      <div className="flex gap-2 h-[33%]">
        <div className="w-[60%] relative bg-[#e7e5e4] shadow-sm overflow-hidden">
          <Image src={imgs[3]} alt="Memory 4" fill priority className="object-cover object-center" sizes="220px" />
        </div>
        <div className="w-[40%] bg-white p-2 shadow-xs border border-[#1c1917]/10 flex flex-col justify-between">
          <span className="font-mono text-[10px] font-bold text-[#6b5836]">04 - 06</span>
          <span className="text-[8px] font-bold uppercase tracking-wider text-[#1c1917] leading-tight">FOREVER & ALWAYS</span>
          <span className="text-[6.5px] text-[#78716c] leading-tight">Holding your hand into our future</span>
        </div>
      </div>
    </div>
  );
}

const HEART_POSITIONS = [
  { left: "275px", top: "92px", width: "146px", height: "90px" },
  { left: "429px", top: "92px", width: "146px", height: "90px" },
  { left: "197px", top: "186px", width: "146px", height: "114px" },
  { left: "347px", top: "186px", width: "156px", height: "114px" },
  { left: "507px", top: "186px", width: "146px", height: "114px" },
  { left: "242px", top: "304px", width: "118px", height: "86px" },
  { left: "364px", top: "304px", width: "122px", height: "86px" },
  { left: "490px", top: "304px", width: "118px", height: "86px" },
  { left: "311px", top: "394px", width: "110px", height: "72px" },
  { left: "429px", top: "394px", width: "110px", height: "72px" },
  { left: "383px", top: "470px", width: "84px", height: "62px" },
];

function HeartSpreadCanvas() {
  const cfg = SITE_CONFIG.section4Magazine.heartSpread;
  return (
    <div
      className="w-[850px] h-[600px] relative select-none overflow-hidden"
      style={{
        background: "radial-gradient(ellipse at 50% 50%, #ffffff 25%, #fff2f5 65%, #fde6ec 100%)",
      }}
    >
      <div className="absolute top-[26px] left-0 w-[850px] flex items-center justify-center z-30 select-none">
        <div
          className="flex items-center text-[28px] font-normal tracking-[0.02em] text-[#4a2e2e] leading-none"
          style={{ fontFamily: "'Playfair Display', 'Bodoni Moda', Georgia, serif" }}
        >
          <span className="w-[425px] text-right pr-3.5">My only</span>
          <span className="w-[425px] text-left pl-3.5">love</span>
        </div>
      </div>
      <div className="absolute bottom-[32px] left-[175px] max-w-[215px] z-20 select-none">
        <p className="text-[12px] italic text-[#4a2e2e]/90 leading-[1.35]" style={{ fontFamily: "serif" }}>
          {cfg.bottomLine1}
          <br />
          {cfg.bottomLine2}
        </p>
      </div>
      <div className="absolute bottom-[34px] right-[175px] z-20 select-none">
        <div className="flex items-center gap-1.5 text-[#ea7a94] opacity-80 text-[13px] tracking-widest font-mono">
          <span>✦</span>
          <span>˚ ༘</span>
          <span className="text-[16px]">♡</span>
          <span>⋆｡˚</span>
        </div>
      </div>
      <div className="relative w-full h-full z-10">
        {HEART_POSITIONS.map((style, idx) => (
          <div
            key={idx}
            className="absolute bg-white shadow-md rounded-[1px] border border-white/90 overflow-hidden transition-transform duration-300 hover:scale-[1.03] hover:z-30"
            style={style}
          >
            <div className="relative w-full h-full bg-[#fceef2]">
              <Image
                src={cfg.images[idx] || "/ref/girl.jpg"}
                alt={`Heart memory ${idx + 1}`}
                fill
                priority
                className="object-cover"
                sizes="180px"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PageHeartLeft() {
  return (
    <div className="relative w-[425px] h-[600px] overflow-hidden select-none">
      <div className="absolute top-0 left-0 w-[850px] h-[600px]">
        <HeartSpreadCanvas />
      </div>
    </div>
  );
}

function PageHeartRight() {
  return (
    <div className="relative w-[425px] h-[600px] overflow-hidden select-none">
      <div className="absolute top-0 left-[-425px] w-[850px] h-[600px]">
        <HeartSpreadCanvas />
      </div>
    </div>
  );
}

function PagePhotoDump() {
  const imgs = SITE_CONFIG.section4Magazine.photoDumpImages;
  return (
    <div className="relative w-full h-full bg-[#faf8f4] text-[#1c1917] p-3.5 select-none overflow-hidden flex flex-col justify-between">
      <div className="flex gap-2 h-[28%]">
        <div className="w-[50%] flex flex-col justify-center">
          <span className="text-[7.5px] font-mono tracking-[0.2em] text-[#78716c] uppercase block">CHAPTER 03</span>
          <h2 className="text-[28px] font-normal tracking-tight uppercase leading-none mt-0.5" style={{ fontFamily: "'Bodoni Moda', serif" }}>
            PHOTO
          </h2>
          <span className="text-[24px] italic leading-none block -mt-1" style={{ fontFamily: "'Bodoni Moda', Georgia, serif", color: ACCENT_GOLD }}>
            DUMP
          </span>
          <span className="text-[6.5px] tracking-[0.16em] uppercase text-[#78716c] mt-1 block">
            COLLECTION OF LITTLE MOMENTS
          </span>
        </div>
        <div className="w-[50%] relative bg-[#e7e5e4] shadow-sm overflow-hidden">
          <Image src={imgs[0]} alt="Dump 1" fill priority className="object-cover object-top" sizes="180px" />
        </div>
      </div>
      <div className="flex gap-2 h-[26%]">
        <div className="w-[50%] relative bg-[#e7e5e4] shadow-sm overflow-hidden">
          <Image src={imgs[1]} alt="Dump 2" fill priority className="object-cover object-top" sizes="180px" />
        </div>
        <div className="w-[50%] relative bg-[#e7e5e4] shadow-sm overflow-hidden">
          <Image src={imgs[2]} alt="Dump 3" fill priority className="object-cover object-center" sizes="180px" />
        </div>
      </div>
      <div className="flex gap-2 h-[24%] items-center">
        <div className="w-[38%] bg-white p-1 pb-3 shadow-md border border-black/10">
          <div className="relative aspect-square w-full bg-[#e7e5e4] overflow-hidden">
            <Image src={imgs[3]} alt="Dump Polar" fill priority className="object-cover object-top" sizes="120px" />
          </div>
        </div>
        <div className="w-[62%] h-full">
          <FilmstripFrame src={imgs[4]} className="w-full h-full" orientation="horizontal" />
        </div>
      </div>
      <div className="relative w-full h-[18%] bg-[#e7e5e4] shadow-sm overflow-hidden">
        <Image src={imgs[5]} alt="Dump Bottom" fill priority className="object-cover object-center" sizes="360px" />
      </div>
    </div>
  );
}

function PagePolaroidArchive() {
  const snaps = SITE_CONFIG.section4Magazine.polaroidArchive;
  return (
    <div
      className="relative w-full h-full p-4 select-none overflow-hidden"
      style={{
        backgroundColor: "#f7f4ed",
        backgroundImage: "linear-gradient(to right, rgba(0,0,0,0.03) 1px, transparent 1px)",
        backgroundSize: "16px 100%",
      }}
    >
      <div className="text-center mb-1">
        <span className="text-[7.5px] font-mono tracking-[0.2em] text-[#78716c] uppercase">POLAROID ARCHIVE</span>
        <h3
          className="text-[21px] font-normal text-[#1c1917] leading-none mt-0.5"
          style={{ fontFamily: "'Aesthetic Script', 'Playfair Display', cursive", color: ACCENT_GOLD }}
        >
          Cherished little memories
        </h3>
      </div>
      <div className="relative w-full h-[88%]">
        <div className="absolute top-[1.5%] left-[3%] w-[46%] bg-white p-1.5 pb-5 shadow-lg rounded-[1px] rotate-[-5deg] border border-black/10 z-10">
          <div className="relative aspect-[4/3] w-full bg-[#e7e5e4] overflow-hidden">
            <Image src={snaps[0].src} alt="Snap 1" fill priority className="object-cover object-top" sizes="160px" />
          </div>
          <span className="text-[13.5px] font-normal text-[#1c1917] block text-center mt-1 leading-tight" style={{ fontFamily: "'Aesthetic Script', 'Playfair Display', cursive" }}>
            {snaps[0].caption}
          </span>
        </div>
        <div className="absolute top-[1.5%] right-[3%] w-[46%] bg-white p-1.5 pb-5 shadow-lg rounded-[1px] rotate-[4deg] border border-black/10 z-10">
          <div className="relative aspect-[4/3] w-full bg-[#e7e5e4] overflow-hidden">
            <Image src={snaps[1].src} alt="Snap 2" fill priority className="object-cover object-top" sizes="160px" />
          </div>
          <span className="text-[13.5px] font-normal text-[#1c1917] block text-center mt-1 leading-tight" style={{ fontFamily: "'Aesthetic Script', 'Playfair Display', cursive" }}>
            {snaps[1].caption}
          </span>
        </div>
        <div className="absolute top-[32%] left-[22%] w-[56%] bg-white p-2 pb-6 shadow-2xl rounded-[1px] rotate-[-1deg] border border-black/15 z-20">
          <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-10 h-3 bg-[#e7e5e4]/90 shadow-xs rotate-[2deg]" />
          <div className="relative aspect-square w-full bg-[#e7e5e4] overflow-hidden">
            <Image src={snaps[2].src} alt="Snap 3" fill priority className="object-cover object-top" sizes="180px" />
          </div>
          <span className="text-[18px] font-normal text-[#1c1917] block text-center mt-1.5 leading-tight" style={{ fontFamily: "'Aesthetic Script', 'Playfair Display', cursive", color: ACCENT_GOLD }}>
            {snaps[2].caption}
          </span>
        </div>
        <div className="absolute bottom-[2%] left-[3%] w-[45%] bg-white p-1.5 pb-4.5 shadow-lg rounded-[1px] rotate-[3deg] border border-black/10 z-10">
          <div className="relative aspect-[4/3] w-full bg-[#e7e5e4] overflow-hidden">
            <Image src={snaps[3].src} alt="Snap 4" fill priority className="object-cover object-center" sizes="160px" />
          </div>
          <span className="text-[13.5px] font-normal text-[#1c1917] block text-center mt-1 leading-tight" style={{ fontFamily: "'Aesthetic Script', 'Playfair Display', cursive" }}>
            {snaps[3].caption}
          </span>
        </div>
        <div className="absolute bottom-[3%] right-[3%] w-[47%] bg-white p-1.5 pb-4.5 shadow-lg rounded-[1px] rotate-[-4deg] border border-black/10 z-10">
          <div className="relative aspect-[4/3] w-full bg-[#e7e5e4] overflow-hidden">
            <Image src={snaps[4].src} alt="Snap 5" fill priority className="object-cover object-top" sizes="160px" />
          </div>
          <span className="text-[13.5px] font-normal text-[#1c1917] block text-center mt-1 leading-tight" style={{ fontFamily: "'Aesthetic Script', 'Playfair Display', cursive" }}>
            {snaps[4].caption}
          </span>
        </div>
      </div>
    </div>
  );
}

function PageLoveLetter() {
  const cfg = SITE_CONFIG.section4Magazine.loveLetter;
  return (
    <div className="relative w-full h-full bg-[#faf8f4] text-[#1c1917] p-5 select-none overflow-hidden flex flex-col justify-between">
      <div className="border-b border-[#1c1917]/15 pb-2 text-center">
        <span className="text-[8px] font-mono tracking-[0.25em] text-[#78716c] uppercase block">CHAPTER 04</span>
        <h2 className="text-[28px] font-normal tracking-tight uppercase leading-none mt-1" style={{ fontFamily: "'Bodoni Moda', serif" }}>
          A LOVE LETTER TO YOU
        </h2>
        <span className="text-[14px] italic leading-none block mt-0.5" style={{ fontFamily: "'Bodoni Moda', Georgia, serif", color: ACCENT_GOLD }}>
          {cfg.subtitle}
        </span>
      </div>
      <div className="my-auto space-y-3 px-2">
        <p className="text-[11px] leading-[1.5] text-[#292524] text-justify font-semibold" style={{ fontFamily: "serif" }}>
          {cfg.salutation}
        </p>
        <p className="text-[9.5px] leading-[1.55] text-[#44403c] text-justify">{cfg.paragraph1}</p>
        <p className="text-[9.5px] leading-[1.55] text-[#44403c] text-justify">{cfg.paragraph2}</p>
      </div>
      <div className="flex justify-between items-end border-t border-[#1c1917]/15 pt-2">
        <div>
          <span className="text-[8px] tracking-wider uppercase text-[#78716c] block">WITH ALL MY LOVE & HEART,</span>
          <span className="text-[22px] font-normal text-[#1c1917] leading-tight block mt-0.5" style={{ fontFamily: "'Aesthetic Script', 'Playfair Display', cursive" }}>
            {SITE_CONFIG.person.senderSignature}
          </span>
        </div>
        <div className="relative w-16 aspect-square bg-[#e7e5e4] rounded-[1px] shadow-sm overflow-hidden border border-white">
          <Image src={cfg.signOffImage} alt="Mini Sign" fill priority className="object-cover object-top" sizes="70px" />
        </div>
      </div>
    </div>
  );
}

function PageFilmstrip() {
  const cfg = SITE_CONFIG.section4Magazine.filmstrip;
  return (
    <div className="relative w-full h-full bg-[#faf8f4] text-[#1c1917] p-4 select-none overflow-hidden flex flex-col justify-between">
      <div className="text-center border-b border-[#1c1917]/15 pb-1">
        <span className="text-[7.5px] font-mono tracking-[0.25em] text-[#78716c] uppercase block">MEMORIES IN MOTION</span>
        <h3 className="text-[20px] font-medium tracking-tight uppercase leading-none mt-0.5" style={{ fontFamily: "'Bodoni Moda', serif" }}>
          FILMSTRIP MEMORIES
        </h3>
      </div>
      <div className="relative w-full h-[80%] overflow-hidden my-auto">
        <div className="absolute -left-6 top-3 w-[115%] bg-black p-1 shadow-xl rotate-[-12deg] z-10">
          <div className="flex justify-around py-0.5 overflow-hidden">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <div key={i} className="w-1.5 h-1.5 bg-white/90 rounded-[0.5px] mx-0.5" />)}
          </div>
          <div className="grid grid-cols-3 gap-1 my-0.5">
            {cfg.topStrip.map((src, i) => (
              <div key={i} className="relative aspect-[16/10] bg-zinc-800 overflow-hidden">
                <Image src={src} alt={`Film ${i}`} fill priority className="object-cover object-top" sizes="120px" />
              </div>
            ))}
          </div>
          <div className="flex justify-around py-0.5 overflow-hidden">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <div key={i} className="w-1.5 h-1.5 bg-white/90 rounded-[0.5px] mx-0.5" />)}
          </div>
        </div>
        <div className="absolute -left-6 bottom-4 w-[115%] bg-black p-1 shadow-xl rotate-[10deg] z-10">
          <div className="flex justify-around py-0.5 overflow-hidden">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <div key={i} className="w-1.5 h-1.5 bg-white/90 rounded-[0.5px] mx-0.5" />)}
          </div>
          <div className="grid grid-cols-3 gap-1 my-0.5">
            {cfg.bottomStrip.map((src, i) => (
              <div key={i} className="relative aspect-[16/10] bg-zinc-800 overflow-hidden">
                <Image src={src} alt={`Film2 ${i}`} fill priority className="object-cover object-top" sizes="120px" />
              </div>
            ))}
          </div>
          <div className="flex justify-around py-0.5 overflow-hidden">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <div key={i} className="w-1.5 h-1.5 bg-white/90 rounded-[0.5px] mx-0.5" />)}
          </div>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[46%] bg-white p-1.5 pb-4 shadow-2xl rounded-[1px] rotate-[-2deg] border border-black/15 z-20">
          <div className="relative aspect-square w-full bg-[#e7e5e4] overflow-hidden">
            <Image src={cfg.centerImage} alt="Center Film" fill priority className="object-cover object-top" sizes="160px" />
          </div>
          <span
            className="text-[12px] text-[#1c1917] block text-center mt-1"
            style={{ fontFamily: "'Aesthetic Script', 'Playfair Display', cursive", color: ACCENT_GOLD }}
          >
            {cfg.centerCaption}
          </span>
        </div>
      </div>
      <div className="text-center pt-1 border-t border-[#1c1917]/10">
        <span className="text-[7px] italic text-[#78716c] font-serif">Frame by frame, the best story ever told</span>
      </div>
    </div>
  );
}

function PageBackCover() {
  const cfg = SITE_CONFIG.section4Magazine.backCover;
  return (
    <div className="relative w-full h-full bg-[#141210] text-white p-6 select-none overflow-hidden flex flex-col justify-between">
      <div className="text-center mt-2">
        <h2 className="text-[34px] font-medium tracking-[0.02em] uppercase leading-none text-white" style={{ fontFamily: "'Bodoni Moda', serif" }}>
          {cfg.headlineTop}
        </h2>
        <h3 className="text-[30px] font-medium tracking-[0.02em] uppercase leading-none mt-1" style={{ fontFamily: "'Bodoni Moda', serif", color: "#d4af6a" }}>
          {cfg.headlineBottom}
        </h3>
        <p className="text-[16px] text-white/80 mt-1" style={{ fontFamily: "'Aesthetic Script', 'Playfair Display', cursive" }}>
          {cfg.scriptLine}
        </p>
      </div>
      <div className="relative w-[78%] mx-auto aspect-[4/5] bg-zinc-900 rounded-[2px] shadow-2xl overflow-hidden border border-white/20 my-auto">
        <Image src={cfg.image} alt="Back Hero" fill priority className="object-cover object-top" sizes="280px" />
      </div>
      <div className="flex justify-between items-end border-t border-white/15 pt-3">
        <div className="bg-white px-2 py-1 rounded-[1px] shadow-md flex flex-col items-center">
          <svg viewBox="0 0 100 24" className="w-[70px] h-[14px]">
            <rect x="2" y="0" width="2" height="24" fill="#000" />
            <rect x="6" y="0" width="1" height="24" fill="#000" />
            <rect x="9" y="0" width="3" height="24" fill="#000" />
            <rect x="14" y="0" width="1.5" height="24" fill="#000" />
            <rect x="18" y="0" width="2.5" height="24" fill="#000" />
            <rect x="23" y="0" width="1" height="24" fill="#000" />
            <rect x="26" y="0" width="3.5" height="24" fill="#000" />
            <rect x="32" y="0" width="1.5" height="24" fill="#000" />
            <rect x="36" y="0" width="2" height="24" fill="#000" />
            <rect x="40" y="0" width="3" height="24" fill="#000" />
            <rect x="45" y="0" width="1" height="24" fill="#000" />
            <rect x="48" y="0" width="2.5" height="24" fill="#000" />
            <rect x="53" y="0" width="1.5" height="24" fill="#000" />
            <rect x="56" y="0" width="3" height="24" fill="#000" />
            <rect x="61" y="0" width="1" height="24" fill="#000" />
            <rect x="64" y="0" width="2" height="24" fill="#000" />
            <rect x="68" y="0" width="3.5" height="24" fill="#000" />
            <rect x="74" y="0" width="1.5" height="24" fill="#000" />
            <rect x="78" y="0" width="2" height="24" fill="#000" />
            <rect x="82" y="0" width="1" height="24" fill="#000" />
            <rect x="85" y="0" width="3" height="24" fill="#000" />
            <rect x="90" y="0" width="1.5" height="24" fill="#000" />
            <rect x="94" y="0" width="2.5" height="24" fill="#000" />
          </svg>
          <span className="font-mono text-[6px] text-black font-bold tracking-[0.1em] mt-0.5">SPECIAL EDITION</span>
        </div>
        <div className="text-right">
          <span className="text-[18px] text-[#d4af6a] block leading-tight" style={{ fontFamily: "'Aesthetic Script', 'Playfair Display', cursive" }}>
            {cfg.closingScript}
          </span>
          <span className="text-[7px] tracking-[0.18em] text-white/60 uppercase block">{cfg.closingSub}</span>
          <span className="text-[8px] font-bold text-white/90 tracking-wider block mt-0.5 uppercase">FOREVER & ALWAYS YOURS</span>
        </div>
      </div>
    </div>
  );
}

function FilmShareModal({
  isOpen,
  onClose,
  name,
}: {
  isOpen: boolean;
  onClose: () => void;
  name: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const playerWrapRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
  const [curTime, setCurTime] = useState(0);
  const [duration, setDuration] = useState(26);
  const [fullscreen, setFullscreen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [captionCopied, setCaptionCopied] = useState(false);
  const [showIgGuide, setShowIgGuide] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const vcfg = SITE_CONFIG.section4Magazine.videoModal;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) {
      videoRef.current?.pause();
      return;
    }
    const id = setTimeout(() => {
      const v = videoRef.current;
      if (!v) return;
      v.currentTime = 0;
      v.play().catch(() => {
        v.muted = true;
        setMuted(true);
        v.play().catch(() => {});
      });
    }, 200);
    return () => clearTimeout(id);
  }, [isOpen]);

  if (!isOpen || !mounted) return null;

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
      setShowControls(true);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    const next = !v.muted;
    v.muted = next;
    setMuted(next);
  };

  const fmt = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const handleDownload = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (downloading) return;
    setDownloading(true);
    try {
      const res = await fetch(vcfg.mp4Src);
      if (!res.ok) throw new Error("Fetch failed");
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${name.toLowerCase()}-birthday-magazine.mp4`;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      }, 100);
    } catch {
      const a = document.createElement("a");
      a.href = "/api/download-video";
      a.download = `${name.toLowerCase()}-birthday-magazine.mp4`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } finally {
      setTimeout(() => setDownloading(false), 1200);
    }
  };

  const openWhatsApp = () => {
    const text = encodeURIComponent(
      `🎉 Watch ${name}'s Special Birthday Magazine flip open! 📖💖✨\n${window.location.origin}`
    );
    window.open(`https://api.whatsapp.com/send?text=${text}`, "_blank");
  };

  const nativeShare = async () => {
    const data = {
      title: `${name}'s Birthday Magazine`,
      text: `Happy Birthday ${name}! 📖💖 Watch her special Birthday Magazine film! ✨`,
      url: window.location.href,
    };
    if (navigator.share) {
      try {
        const res = await fetch(vcfg.mp4Src);
        if (res.ok && navigator.canShare) {
          const blob = await res.blob();
          const file = new File([blob], `${name.toLowerCase()}-birthday-magazine.mp4`, {
            type: "video/mp4",
          });
          if (navigator.canShare({ files: [file] })) {
            await navigator.share({ ...data, files: [file] });
            return;
          }
        }
        await navigator.share(data);
      } catch (err) {
        if ((err as Error).name !== "AbortError") openWhatsApp();
      }
    } else {
      openWhatsApp();
    }
  };

  const pct = duration > 0 ? (curTime / duration) * 100 : 0;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Birthday Magazine Film"
      className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/75 backdrop-blur-md p-3 sm:p-6 select-none overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#FAF7F2] border-2 border-[#c59a45]/55 ring-1 ring-[#9f773a]/25 rounded-2xl sm:rounded-3xl shadow-[0_25px_80px_rgba(0,0,0,0.65)] overflow-hidden flex flex-col my-auto max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative flex items-center justify-between px-6 py-4 border-b border-[#e5d8c3] bg-gradient-to-r from-[#FAF7F2] via-[#F4EFE6] to-[#FAF7F2]">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono tracking-[0.24em] text-[#9f773a] uppercase font-semibold mb-0.5">
              ✦ SPECIAL BIRTHDAY ARCHIVE · {name.toUpperCase()} ✦
            </span>
            <h2 className="text-xl sm:text-2xl font-serif tracking-wide text-[#2b2118] font-semibold">
              The Birthday Magazine Film
            </h2>
            <p className="font-['Caveat',cursive] text-base sm:text-lg text-[#8a6839] leading-none mt-0.5">
              Every photograph, flipbook page, and your song — saved as a living keepsake
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-[#FFFDF9] hover:bg-[#F0E6D8] text-[#8a6839] hover:text-[#2b2118] border border-[#c59a45]/50 flex items-center justify-center transition-all cursor-pointer active:scale-95 shadow-sm"
            aria-label="Close dialog"
          >
            <X className="w-4 h-4 text-[#9f773a]" />
          </button>
        </div>

        <div className="p-2 sm:p-4 bg-[#F2ECE1] border-b border-[#e5d8c3]">
          <div
            ref={playerWrapRef}
            onMouseMove={() => {
              setShowControls(true);
              if (hideTimer.current) clearTimeout(hideTimer.current);
              if (playing) hideTimer.current = setTimeout(() => setShowControls(false), 2500);
            }}
            onClick={togglePlay}
            className="relative w-full bg-[#FAF7F2] rounded-xl overflow-hidden border border-[#d8c7b0] shadow-md aspect-[16/10] sm:aspect-[16/9] max-h-[54vh] cursor-pointer group flex items-center justify-center"
          >
            <video
              ref={videoRef}
              playsInline
              loop
              preload="auto"
              className="w-full h-full object-contain bg-[#FAF7F2]"
              onTimeUpdate={() => {
                const v = videoRef.current;
                if (!v) return;
                setCurTime(v.currentTime);
                if (v.duration && !isNaN(v.duration)) setDuration(v.duration);
              }}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
            >
              <source src={vcfg.mp4Src} type="video/mp4" />
              <source src={vcfg.webmSrc} type="video/webm" />
            </video>
            {!playing && (
              <div className="absolute inset-0 flex items-center justify-center bg-[#2b2118]/25 backdrop-blur-[1px] transition-all">
                <div className="w-14 h-14 rounded-full bg-[#FAF7F2] border-2 border-[#9f773a] text-[#9f773a] flex items-center justify-center shadow-xl hover:scale-105 transition-all">
                  <Play className="w-6 h-6 fill-current translate-x-0.5 text-[#9f773a]" />
                </div>
              </div>
            )}
            <div className="absolute top-3 right-3 z-30 pointer-events-auto" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={toggleMute}
                className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF7F2]/95 hover:bg-[#FAF7F2] text-[#5a4328] text-[11px] font-serif tracking-wider border border-[#c59a45]/60 shadow-md backdrop-blur-sm transition-all active:scale-95 cursor-pointer"
              >
                {muted ? (
                  <>
                    <VolumeX className="w-3.5 h-3.5 text-[#9f773a]" />
                    <span className="font-semibold">Unmute Melody</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5 text-[#9f773a]" />
                    <span className="font-semibold">{vcfg.songBadge}</span>
                  </>
                )}
              </button>
            </div>
            <div
              onClick={(e) => e.stopPropagation()}
              className={`absolute inset-x-0 bottom-0 z-20 px-4 py-3 bg-gradient-to-t from-[#FAF7F2]/95 via-[#FAF7F2]/80 to-transparent flex flex-col gap-2 transition-opacity duration-300 ${
                showControls || !playing ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
              }`}
            >
              <div className="relative w-full flex items-center h-3 group/bar cursor-pointer">
                <input
                  type="range"
                  min={0}
                  max={duration || 26}
                  step={0.05}
                  value={curTime}
                  onChange={(e) => {
                    if (!videoRef.current) return;
                    const t = Number(e.target.value);
                    videoRef.current.currentTime = t;
                    setCurTime(t);
                  }}
                  className="absolute inset-0 w-full h-full opacity-0 z-20 cursor-pointer"
                  aria-label="Seek video"
                />
                <div className="w-full h-1.5 bg-[#e2d5c0] rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#9f773a] to-[#c59a45]" style={{ width: `${pct}%` }} />
                </div>
                <div
                  className="absolute w-3 h-3 rounded-full bg-[#9f773a] border border-[#FAF7F2] shadow-sm pointer-events-none -translate-x-1/2 scale-0 group-hover/bar:scale-100 transition-transform"
                  style={{ left: `${pct}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-xs text-[#5a4328]">
                <div className="flex items-center gap-2.5">
                  <button type="button" onClick={togglePlay} className="p-1 rounded-full hover:bg-[#e8dcce] text-[#9f773a] transition-all cursor-pointer" aria-label={playing ? "Pause" : "Play"}>
                    {playing ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                  </button>
                  <div className="font-mono text-[11px] text-[#8a6839] tracking-wider font-semibold">
                    <span>{fmt(curTime)}</span>
                    <span className="opacity-40 mx-1">/</span>
                    <span>{fmt(duration)}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button type="button" onClick={toggleMute} className="p-1 rounded-full hover:bg-[#e8dcce] text-[#8a6839] transition-all cursor-pointer" aria-label={muted ? "Unmute" : "Mute"}>
                    {muted ? <VolumeX className="w-4 h-4 text-[#9f773a]" /> : <Volume2 className="w-4 h-4 text-[#9f773a]" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!playerWrapRef.current) return;
                      if (document.fullscreenElement) {
                        document.exitFullscreen().catch(() => {});
                        setFullscreen(false);
                      } else {
                        playerWrapRef.current.requestFullscreen().catch(() => {});
                        setFullscreen(true);
                      }
                    }}
                    className="p-1 rounded-full hover:bg-[#e8dcce] text-[#8a6839] transition-all cursor-pointer"
                    aria-label="Toggle Fullscreen"
                  >
                    {fullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-5 bg-gradient-to-b from-[#FAF7F2] to-[#F7F2E7] flex flex-col gap-3.5">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <a
              href="/api/download-video"
              download={`${name.toLowerCase()}-birthday-magazine.mp4`}
              onClick={handleDownload}
              className="flex items-center justify-center sm:justify-start gap-2.5 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#9f773a] via-[#b98d45] to-[#9f773a] hover:brightness-105 active:scale-95 text-[#FAF7F2] font-serif font-bold text-xs tracking-wider uppercase shadow-md shadow-[#9f773a]/30 border border-[#f5dfa8]/60 transition-all cursor-pointer select-none"
            >
              {downloading ? (
                <>
                  <span className="w-4 h-4 border-2 border-[#FAF7F2] border-t-transparent rounded-full animate-spin" />
                  <span>Saving MP4 Video...</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 stroke-[2.5]" />
                  <span>Download Magazine Video (MP4)</span>
                  <span className="text-[10px] opacity-85 font-mono lowercase tracking-normal px-2 py-0.5 rounded-full bg-black/15">
                    with music
                  </span>
                </>
              )}
            </a>
            <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap justify-center">
              <button type="button" onClick={openWhatsApp} className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FFFDF9] hover:bg-[#F2ECE1] text-[#3d2e1e] border border-[#c59a45]/50 hover:border-[#9f773a] text-xs font-serif font-semibold tracking-wider transition-all cursor-pointer active:scale-95 shadow-sm">
                <span>WhatsApp</span>
              </button>
              <button type="button" onClick={() => setShowIgGuide((v) => !v)} className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FFFDF9] hover:bg-[#F2ECE1] text-[#3d2e1e] border border-[#c59a45]/50 hover:border-[#9f773a] text-xs font-serif font-semibold tracking-wider transition-all cursor-pointer active:scale-95 shadow-sm">
                <span>Instagram</span>
              </button>
              <button type="button" onClick={nativeShare} className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FFFDF9] hover:bg-[#F2ECE1] text-[#3d2e1e] border border-[#c59a45]/50 hover:border-[#9f773a] text-xs font-serif font-semibold tracking-wider transition-all cursor-pointer active:scale-95 shadow-sm">
                <Share2 className="w-3.5 h-3.5 text-[#9f773a]" />
                <span className="hidden sm:inline">Share</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2400);
                }}
                className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#FFFDF9] hover:bg-[#F2ECE1] text-[#3d2e1e] border border-[#c59a45]/50 hover:border-[#9f773a] text-xs font-mono transition-all cursor-pointer active:scale-95 shadow-sm"
              >
                {copied ? <Check className="w-3 h-3 text-[#9f773a]" /> : <Copy className="w-3 h-3 text-[#9f773a]" />}
                <span>{copied ? "Copied!" : "Copy"}</span>
              </button>
            </div>
          </div>

          {showIgGuide && (
            <div className="p-3.5 rounded-2xl bg-[#FFFDF9] border border-[#d8c3a5] text-xs text-[#4a3a28] flex flex-col gap-2.5 shadow-md">
              <div className="flex items-center justify-between border-b border-[#e8dcce] pb-1.5">
                <span className="font-serif italic font-semibold text-[#2b2118]">How to post on your Instagram Story or Reel:</span>
                <button type="button" onClick={() => setShowIgGuide(false)} className="text-[#9f773a] hover:text-[#2b2118] text-xs px-1">✕</button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[11px] leading-relaxed">
                <div className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#e5d8c3]">
                  <span className="font-serif font-bold text-[#9f773a] block mb-0.5">1. Save Video</span>
                  Tap <strong className="text-[#2b2118]">Download Video</strong> to save the flipbook recording to your photos.
                </div>
                <div className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#e5d8c3]">
                  <span className="font-serif font-bold text-[#9f773a] block mb-0.5">2. Open Instagram</span>
                  Tap <strong className="text-[#2b2118]">+ Story</strong> or <strong className="text-[#2b2118]">Reel</strong>, and choose the video from your gallery.
                </div>
                <div className="p-2.5 rounded-xl bg-[#FAF7F2] border border-[#e5d8c3] flex flex-col justify-between gap-1.5">
                  <div>
                    <span className="font-serif font-bold text-[#9f773a] block mb-0.5">3. Tag & Wish</span>
                    Tag <strong className="text-[#2b2118]">@{name.toLowerCase()}</strong> to share the birthday love!
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(vcfg.shareCaption);
                      setCaptionCopied(true);
                      setTimeout(() => setCaptionCopied(false), 2400);
                    }}
                    className="flex items-center justify-center gap-1 py-1 px-2.5 rounded-full bg-[#9f773a]/15 hover:bg-[#9f773a]/25 text-[#725224] text-[10px] font-serif font-semibold transition-all border border-[#9f773a]/30 cursor-pointer"
                  >
                    {captionCopied ? <Check className="w-2.5 h-2.5 text-[#9f773a]" /> : <Copy className="w-2.5 h-2.5 text-[#9f773a]" />}
                    <span>{captionCopied ? "Caption Copied!" : "Copy Caption 💖"}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between pt-1 border-t border-[#e8dcce] text-[11px]">
            <span className="font-['Caveat',cursive] text-lg text-[#9f773a]">
              “From the first page to the last, made with love for {name}✨”
            </span>
            <span className="font-serif italic text-[#8a6839] opacity-80 hidden sm:inline">
              Vogue Birthday Edition · Issue 000456
            </span>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

function FlipBook() {
  const bookRef = useRef<HTMLDivElement>(null);
  const flipInst = useRef<PageFlip | null>(null);
  const [pageIdx, setPageIdx] = useState(0);
  const [pageCount, setPageCount] = useState(0);
  const [scale, setScale] = useState(1);
  const [rotated, setRotated] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [autoFlip, setAutoFlip] = useState(false);
  const cfg = SITE_CONFIG.section4Magazine;

  const flipNext = () => {
    const pf = flipInst.current;
    if (!pf) return;
    try {
      pf.flipNext();
    } catch {
      try {
        (pf as unknown as { turnToNextPage?: () => void }).turnToNextPage?.();
      } catch {
        // ignore
      }
    }
  };

  useEffect(() => {
    if (!autoFlip) return;
    const id = setInterval(() => {
      const pf = flipInst.current;
      if (!pf) return;
      if (pageIdx >= (pageCount || 18) - 1) {
        try {
          pf.flip(0);
        } catch {
          // ignore
        }
      } else {
        flipNext();
      }
    }, 2800);
    return () => clearInterval(id);
  }, [autoFlip, pageIdx, pageCount]);

  useEffect(() => {
    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (w >= 900 && h >= 720) {
        setScale(1);
      } else if (rotated) {
        setScale(Math.min(1, Math.max(300, h - 120) / 850, Math.max(200, w - 20) / 600));
      } else {
        setScale(Math.min(1, Math.max(300, w - 16) / 850, Math.max(200, h - 120) / 600));
      }
    };
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [rotated]);

  useEffect(() => {
    const el = bookRef.current;
    if (!el) return;
    const pf = new PageFlip(el, {
      width: 425,
      height: 600,
      size: "fixed",
      autoSize: true,
      showCover: true,
      drawShadow: true,
      maxShadowOpacity: 0.5,
      usePortrait: false,
      mobileScrollSupport: false,
      swipeDistance: 20,
      startPage: 0,
      disableFlipByClick: true,
      clickEventForward: true,
    });
    flipInst.current = pf;
    pf.on("flip", (e) => setPageIdx(e.data as number));
    pf.on("init", () => setPageCount(pf.getPageCount()));

    const pages = el.querySelectorAll<HTMLElement>(".book-page");
    if (pages.length > 0) {
      try {
        pf.loadFromHTML(pages);
      } catch (err) {
        console.warn("pageFlip loadFromHTML error:", err);
      }
    }

    const blockFlip = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest?.('button, a, input, textarea, select, [role="button"], [data-no-flip="true"], .interactive')) {
        e.stopPropagation();
      }
    };

    el.addEventListener("pointerdown", blockFlip, { capture: true });
    el.addEventListener("mousedown", blockFlip, { capture: true });
    el.addEventListener("touchstart", blockFlip, { capture: true, passive: true });
    el.addEventListener("pointerup", blockFlip, { capture: true });
    el.addEventListener("mouseup", blockFlip, { capture: true });
    el.addEventListener("touchend", blockFlip, { capture: true });

    return () => {
      el.removeEventListener("pointerdown", blockFlip, { capture: true });
      el.removeEventListener("mousedown", blockFlip, { capture: true });
      el.removeEventListener("touchstart", blockFlip, { capture: true });
      el.removeEventListener("pointerup", blockFlip, { capture: true });
      el.removeEventListener("mouseup", blockFlip, { capture: true });
      el.removeEventListener("touchend", blockFlip, { capture: true });
      try {
        // Restore React-owned .book-page nodes before removing PageFlip wrapper
        // (pf.destroy() calls el.remove(), which deletes the container in React 19 Strict Mode)
        const internal = pf as unknown as {
          clear?: () => void;
          getUI?: () => { destroy?: () => void };
          off?: (ev: string) => void;
        };
        internal.off?.("flip");
        internal.off?.("init");
        internal.clear?.();
        internal.getUI?.()?.destroy?.();
        el.classList.remove("stf__parent");
        el.style.minWidth = "";
        el.style.minHeight = "";
        el.style.maxWidth = "";
        el.querySelectorAll<HTMLElement>(".book-page").forEach((pg, idx) => {
          pg.classList.remove("stf__item", "--hard", "--soft", "--simple", "--left", "--right");
          pg.style.cssText =
            idx === 0
              ? "width: 425px; height: 600px; isolation: isolate;"
              : "width: 425px; height: 600px;";
        });
      } catch {
        // ignore
      }
      flipInst.current = null;
    };
  }, []);

  const isCover = pageIdx === 0;
  const isBack = pageCount > 0 && pageIdx >= pageCount - 1;

  return (
    <div className="flex flex-col items-center justify-center w-full select-none">
      <div className="flex items-center justify-between w-full max-w-[850px] px-3 mb-2 z-30">
        <div className="text-[11px] font-mono tracking-widest text-[#9f773a] opacity-80 uppercase font-medium">
          {rotated ? "16:9 Widescreen View" : "Landscape Editorial"}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAutoFlip((v) => !v)}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase backdrop-blur-md shadow-md transition-all cursor-pointer active:scale-95 ${
              autoFlip
                ? "bg-[#d4af37] text-[#141210] font-bold border border-[#d4af37]"
                : "bg-[#1c1815]/80 hover:bg-[#1c1815] text-[#e8d5be] border border-[#9f773a]/40"
            }`}
          >
            {autoFlip ? "Pause" : "Auto Flip"}
          </button>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase bg-gradient-to-r from-[#9f773a]/30 via-[#d4af37]/45 to-[#9f773a]/30 hover:brightness-125 text-[#f5e7d5] border border-[#d4af37]/60 backdrop-blur-md shadow-md transition-all cursor-pointer active:scale-95"
          >
            <Film className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>Film & Share</span>
          </button>
          <button
            type="button"
            onClick={() => setRotated((r) => !r)}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase bg-[#1c1815]/80 hover:bg-[#1c1815] text-[#e8d5be] border border-[#9f773a]/40 backdrop-blur-md shadow-md transition-all cursor-pointer active:scale-95"
          >
            <span>{rotated ? "Rotate (9:16)" : "Rotate (16:9)"}</span>
          </button>
        </div>
      </div>

      <div
        className="relative flex items-center justify-center transition-all duration-500 ease-out"
        style={{ width: (rotated ? 600 : 850) * scale, height: (rotated ? 850 : 600) * scale }}
      >
        <div
          className="shrink-0 flex items-center justify-center transition-transform duration-500 ease-out"
          style={{
            width: 850,
            height: 600,
            transform: `${rotated ? "rotate(90deg) " : ""}scale(${scale})`,
            transformOrigin: "center center",
          }}
        >
          <div
            ref={bookRef}
            className="w-[850px] h-[600px] transition-transform duration-500 ease-out"
            style={{
              transform: isCover
                ? "translateX(-212.5px)"
                : isBack
                  ? "translateX(212.5px)"
                  : "translateX(0px)",
            }}
          >
            <div
              className="book-page relative overflow-hidden bg-[#c8b8a3] text-white shadow-2xl rounded-md select-none"
              style={{ width: 425, height: 600, isolation: "isolate" }}
              data-density="hard"
            >
              <div className="absolute inset-0 overflow-hidden">
                <Image
                  src={cfg.coverImage}
                  alt="Vogue Magazine Birthday Cover"
                  fill
                  priority
                  draggable={false}
                  className="object-cover pointer-events-none select-none transition-transform duration-700"
                  style={{ objectPosition: "center 20%", filter: "contrast(102%) brightness(102%) saturate(102%)" }}
                />
              </div>
              <div
                className="absolute inset-0 pointer-events-none z-10"
                style={{ background: "radial-gradient(ellipse at center, transparent 52%, rgba(42, 27, 18, 0.15) 100%)" }}
                aria-hidden="true"
              />
              <div className="absolute inset-0 z-20 pointer-events-none select-none">
                <div className="absolute top-[2.2%] left-0 right-0 px-[14px] text-center select-none">
                  <h1
                    className="font-medium uppercase text-white select-none m-0"
                    style={{
                      fontFamily: "'Bodoni Moda', Didot, 'Bodoni 72', 'Times New Roman', serif",
                      fontWeight: 500,
                      fontSize: "94px",
                      lineHeight: 0.82,
                      letterSpacing: "-0.075em",
                      textShadow: "0 2px 10px rgba(0,0,0,0.75)",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {cfg.masthead}
                  </h1>
                </div>
                <div className="absolute top-[16%] right-[5.8%] text-right">
                  <span
                    className="font-normal text-[9px] tracking-[0.18em] text-white/95 uppercase"
                    style={{ fontFamily: "'Bodoni Moda', serif", textShadow: "0 1px 4px rgba(0,0,0,0.85)" }}
                  >
                    {cfg.issueLabel}
                  </span>
                </div>
                <div className="absolute top-[27%] left-[6%] max-w-[50%] flex flex-col items-start text-left">
                  <span
                    className="text-[23px] font-medium tracking-[-0.045em] text-white leading-[0.88] uppercase"
                    style={{ fontFamily: "'Bodoni Moda', serif", textShadow: "0 2px 8px rgba(0,0,0,0.85)" }}
                  >
                    {SITE_CONFIG.person.nameUpper}
                  </span>
                  <span
                    className="text-[11px] font-normal tracking-[0.04em] text-white/95 leading-[1.25] uppercase mt-1.5"
                    style={{ fontFamily: "'Bodoni Moda', serif", textShadow: "0 1px 4px rgba(0,0,0,0.85)" }}
                  >
                    TIMELESS AND
                    <br />
                    BEAUTIFUL,
                    <br />
                    <span className="italic">{cfg.coverSubhead}</span>
                  </span>
                </div>
                <div className="absolute top-[42%] right-[6%] flex flex-col items-end text-right">
                  <span
                    className="font-medium text-[68px] leading-[0.82] tracking-[-0.03em] text-white"
                    style={{ fontFamily: "'Bodoni Moda', serif", textShadow: "0 3px 12px rgba(0,0,0,0.85)" }}
                  >
                    {cfg.coverHeadline}
                  </span>
                  <span
                    className="font-medium text-[27px] tracking-[-0.045em] leading-[0.88] text-white uppercase mt-0.5"
                    style={{ fontFamily: "'Bodoni Moda', serif", textShadow: "0 2px 10px rgba(0,0,0,0.85)" }}
                  >
                    {cfg.coverEditionTop}
                    <br />
                    {cfg.coverEditionBottom}
                  </span>
                </div>
                <div className="absolute bottom-[5.2%] left-[6%] max-w-[56%] flex flex-col items-start text-left">
                  <span
                    className="text-[11px] tracking-[0.1em] text-white/90 leading-tight uppercase font-normal"
                    style={{ fontFamily: "'Bodoni Moda', serif", textShadow: "0 1px 4px rgba(0,0,0,0.85)" }}
                  >
                    FEATURING
                    <br />
                    {cfg.coverFeatureBottom}
                  </span>
                  <span
                    className="text-[22px] font-medium tracking-[-0.045em] text-white leading-[0.9] uppercase mt-1"
                    style={{ fontFamily: "'Bodoni Moda', serif", textShadow: "0 2px 8px rgba(0,0,0,0.85)" }}
                  >
                    {SITE_CONFIG.person.nameUpper}
                  </span>
                </div>
                <div className="absolute bottom-[4.2%] right-[6%]">
                  <div className="bg-white px-2 py-1 rounded-sm shadow-md flex flex-col items-center justify-center">
                    <svg viewBox="0 0 100 24" className="w-[82px] h-[16px]">
                      <rect x="2" y="0" width="2" height="24" fill="#000" />
                      <rect x="6" y="0" width="1" height="24" fill="#000" />
                      <rect x="9" y="0" width="3" height="24" fill="#000" />
                      <rect x="14" y="0" width="1.5" height="24" fill="#000" />
                      <rect x="18" y="0" width="2.5" height="24" fill="#000" />
                      <rect x="23" y="0" width="1" height="24" fill="#000" />
                      <rect x="26" y="0" width="3.5" height="24" fill="#000" />
                      <rect x="32" y="0" width="1.5" height="24" fill="#000" />
                      <rect x="36" y="0" width="2" height="24" fill="#000" />
                      <rect x="40" y="0" width="3" height="24" fill="#000" />
                      <rect x="45" y="0" width="1" height="24" fill="#000" />
                      <rect x="48" y="0" width="2.5" height="24" fill="#000" />
                      <rect x="53" y="0" width="1.5" height="24" fill="#000" />
                      <rect x="56" y="0" width="3" height="24" fill="#000" />
                      <rect x="61" y="0" width="1" height="24" fill="#000" />
                      <rect x="64" y="0" width="2" height="24" fill="#000" />
                      <rect x="68" y="0" width="3.5" height="24" fill="#000" />
                      <rect x="74" y="0" width="1.5" height="24" fill="#000" />
                      <rect x="78" y="0" width="2" height="24" fill="#000" />
                      <rect x="82" y="0" width="1" height="24" fill="#000" />
                      <rect x="85" y="0" width="3" height="24" fill="#000" />
                      <rect x="90" y="0" width="1.5" height="24" fill="#000" />
                      <rect x="94" y="0" width="2.5" height="24" fill="#000" />
                    </svg>
                    <span className="font-mono text-[7px] text-black font-bold tracking-[0.12em] mt-0.5">
                      {cfg.barcodeText}
                    </span>
                  </div>
                </div>
              </div>
              <div
                className="absolute inset-0 pointer-events-none select-none z-30"
                style={{
                  background:
                    "linear-gradient(to right, rgba(0,0,0,0.25) 0%, rgba(255,255,255,0.06) 2%, rgba(0,0,0,0.03) 5%, transparent 12%, transparent 95%, rgba(0,0,0,0.12) 100%)",
                }}
              />
            </div>

            <div className="book-page relative overflow-hidden bg-[#faf8f4] text-[#1c1917] shadow-md select-none" style={{ width: 425, height: 600 }}><PageToc /></div>
            <div className="book-page relative overflow-hidden bg-[#faf8f4] shadow-md select-none" style={{ width: 425, height: 600 }}><PageEditorialGrid /></div>
            <div className="book-page relative overflow-hidden bg-[#faf8f4] text-[#1c1917] shadow-md select-none" style={{ width: 425, height: 600 }}><PageWhosThatGirl /></div>
            <div className="book-page relative overflow-hidden bg-[#faf8f4] text-[#1c1917] shadow-md select-none" style={{ width: 425, height: 600 }}><PageInstagramQueen /></div>
            <div className="book-page relative overflow-hidden bg-[#faf8f4] text-[#1c1917] shadow-md select-none" style={{ width: 425, height: 600 }}><PageThingsAboutHer /></div>
            <div className="book-page relative overflow-hidden bg-[#faf8f4] text-[#1c1917] shadow-md select-none" style={{ width: 425, height: 600 }}><PageTwelveTraits /></div>
            <div className="book-page relative overflow-hidden bg-[#faf8f4] text-[#1c1917] shadow-md select-none" style={{ width: 425, height: 600 }}><PageFiveReasons /></div>
            <div className="book-page relative overflow-hidden bg-[#f6f2ea] text-[#1c1917] shadow-md select-none" style={{ width: 425, height: 600 }}><PagePortraitSpotlight /></div>
            <div className="book-page relative overflow-hidden bg-[#faf8f4] text-[#1c1917] shadow-md select-none" style={{ width: 425, height: 600 }}><PageFavouriteMemory /></div>
            <div className="book-page relative overflow-hidden bg-[#faf8f4] text-[#1c1917] shadow-md select-none" style={{ width: 425, height: 600 }}><PageStoryGrid /></div>
            <div className="book-page relative overflow-hidden bg-[#fff2f5] text-[#1c1917] shadow-md select-none" style={{ width: 425, height: 600 }}><PageHeartLeft /></div>
            <div className="book-page relative overflow-hidden bg-[#fff2f5] text-[#1c1917] shadow-md select-none" style={{ width: 425, height: 600 }}><PageHeartRight /></div>
            <div className="book-page relative overflow-hidden bg-[#faf8f4] text-[#1c1917] shadow-md select-none" style={{ width: 425, height: 600 }}><PagePhotoDump /></div>
            <div className="book-page relative overflow-hidden bg-[#f7f4ed] text-[#1c1917] shadow-md select-none" style={{ width: 425, height: 600 }}><PagePolaroidArchive /></div>
            <div className="book-page relative overflow-hidden bg-[#faf8f4] text-[#1c1917] shadow-md select-none" style={{ width: 425, height: 600 }}><PageLoveLetter /></div>
            <div className="book-page relative overflow-hidden bg-[#faf8f4] text-[#1c1917] shadow-md select-none" style={{ width: 425, height: 600 }}><PageFilmstrip /></div>
            <div className="book-page relative overflow-hidden bg-[#141210] text-white shadow-2xl rounded-md select-none" data-density="hard" style={{ width: 425, height: 600 }}><PageBackCover /></div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center gap-2.5 sm:gap-3 mt-4 px-4 sm:px-5 py-2 rounded-full bg-[#1c1815]/85 backdrop-blur-md border border-[#9f773a]/30 shadow-lg z-30 select-none">
        <button
          type="button"
          aria-label="Previous Page"
          onClick={() => {
            const pf = flipInst.current;
            if (!pf) return;
            try {
              pf.flipPrev();
            } catch {
              try {
                (pf as unknown as { turnToPrevPage?: () => void }).turnToPrevPage?.();
              } catch {
                // ignore
              }
            }
          }}
          disabled={isCover}
          className={`px-3 sm:px-3.5 py-1.5 text-xs font-semibold tracking-wider uppercase rounded-full bg-[#9f773a]/25 hover:bg-[#9f773a]/40 active:scale-95 text-[#f5e7d5] border border-[#9f773a]/40 transition-all cursor-pointer shadow-sm touch-manipulation ${
            isCover ? "opacity-30 cursor-not-allowed pointer-events-none" : ""
          }`}
        >
          ‹ Prev
        </button>
        <span className="text-[11px] font-mono text-[#e8d5be] font-semibold tracking-widest px-2 sm:px-3 min-w-[75px] sm:min-w-[90px] text-center">
          {isCover ? "COVER" : isBack ? "BACK" : `${pageIdx} - ${Math.min(pageIdx + 1, (pageCount || 18) - 1)} / ${pageCount || 18}`}
        </span>
        <button
          type="button"
          aria-label="Next Page"
          onClick={flipNext}
          disabled={isBack}
          className={`px-3 sm:px-3.5 py-1.5 text-xs font-semibold tracking-wider uppercase rounded-full bg-[#9f773a]/25 hover:bg-[#9f773a]/40 active:scale-95 text-[#f5e7d5] border border-[#9f773a]/40 transition-all cursor-pointer shadow-sm touch-manipulation ${
            isBack ? "opacity-30 cursor-not-allowed pointer-events-none" : ""
          }`}
        >
          Next ›
        </button>
        <div className="w-[1px] h-4 bg-[#9f773a]/30 mx-0.5" />
        <button
          type="button"
          aria-label="Download Video & Share Reel"
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold tracking-wider uppercase rounded-full bg-gradient-to-r from-[#9f773a]/25 via-[#d4af37]/35 to-[#9f773a]/25 hover:brightness-125 text-[#f5e7d5] border border-[#d4af37]/60 transition-all cursor-pointer shadow-sm touch-manipulation active:scale-95"
        >
          <Film className="w-3.5 h-3.5 text-[#d4af37]" />
          <span>Film & Share</span>
        </button>
        <button
          type="button"
          aria-label={rotated ? "Switch to Portrait View" : "Rotate to 16:9 Landscape View"}
          onClick={() => setRotated((r) => !r)}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold tracking-wider uppercase rounded-full transition-all cursor-pointer shadow-sm touch-manipulation active:scale-95 ${
            rotated
              ? "bg-[#d8c3a5] text-[#1c1815] border border-[#d8c3a5] font-bold shadow-md"
              : "bg-[#9f773a]/25 hover:bg-[#9f773a]/40 text-[#f5e7d5] border border-[#9f773a]/40"
          }`}
        >
          <span>{rotated ? "9:16" : "16:9"}</span>
        </button>
      </div>

      <FilmShareModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        name={SITE_CONFIG.person.name}
      />
    </div>
  );
}

export default function MagazineSection() {
  return (
    <div className="stage">
      <style>{`
        .stage {
          --bg-parchment: #FAF7F2;
          position: relative;
          min-height: 100dvh;
          width: 100%;
          overflow: hidden;
          background: var(--bg-parchment);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .stage__ground {
          position: absolute;
          inset: 0;
          background: radial-gradient(85% 75% at 50% 30%, #FFFDF9 0%, #FAF6EE 55%, #F0E8DA 100%);
        }
        .stage__vignette {
          position: absolute;
          inset: 0;
          background: radial-gradient(135% 115% at 50% 50%, transparent 55%, rgba(140, 110, 75, 0.08) 100%);
          pointer-events: none;
        }
        .stage__book-wrapper {
          position: relative;
          z-index: 5;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          max-width: 100vw;
        }
        .stage__book-shadow {
          position: absolute;
          bottom: 2%;
          left: 50%;
          width: 70%;
          height: 38px;
          transform: translateX(-50%);
          background: radial-gradient(ellipse at center, rgba(90, 65, 40, 0.18) 0%, transparent 72%);
          filter: blur(12px);
          pointer-events: none;
        }
        @media (min-width: 1400px) {
          .stage__book-wrapper { transform: scale(1.05); transform-origin: center center; }
        }
        @media (max-width: 960px) {
          .stage__book-wrapper { transform: scale(min(0.95, calc((100vw - 36px) / 850))); transform-origin: center center; }
        }
        @media (max-width: 768px) {
          .stage__book-wrapper { transform: scale(min(0.92, calc((100vw - 28px) / 425))); transform-origin: center center; }
        }
      `}</style>
      <div className="stage__ground" />
      <div className="stage__vignette" />
      <div className="stage__book-wrapper">
        <div className="stage__book-shadow" />
        <FlipBook />
      </div>
    </div>
  );
}
