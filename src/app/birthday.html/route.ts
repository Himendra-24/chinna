import { NextResponse } from "next/server";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { SITE_CONFIG } from "@/config/customize";

export const dynamic = "force-dynamic";

export async function GET() {
  const tplPath = path.join(process.cwd(), "src", "templates", "birthday.html");
  let html = await readFile(tplPath, "utf8");
  const cfg = SITE_CONFIG.section1Reveal;
  const birthMs = new Date(SITE_CONFIG.person.birthDateIsoIST).getTime();

  html = html
    .replace('src="/bg2.jpg"', `src="${cfg.backgroundImage}"`)
    .replace("const BG_REVEAL_SRC = '/bg2.jpg';", `const BG_REVEAL_SRC = ${JSON.stringify(cfg.backgroundImage)};`)
    .replace('src="/sounds/pipi-song.mp3"', `src="${cfg.audioSrc}"`)
    .replace(/<div class="player-title">[\s\S]*?<\/div>/, `<div class="player-title">${cfg.songTitle}</div>`)
    .replace(/<div class="player-artist">[\s\S]*?<\/div>/, `<div class="player-artist">${cfg.songArtist}</div>`)
    .replace(/<div class="intro-label">[\s\S]*?<\/div>/, `<div class="intro-label">${cfg.introLabel}</div>`)
    .replace(/const BIRTH_UTC_MS = [^;]+;/, `const BIRTH_UTC_MS = ${birthMs};`)
    .replace(/const GIRL_COUNT = \d+;/, `const GIRL_COUNT = ${cfg.playerPhotoCount};`)
    .replace(/\{ text: "Happy Birthday",/, `{ text: ${JSON.stringify(cfg.balloonDesktopText)},`)
    .replace(/\{ text: "Happy",/, `{ text: ${JSON.stringify(cfg.balloonMobileLine1)},`)
    .replace(/\{ text: "Birthday",/, `{ text: ${JSON.stringify(cfg.balloonMobileLine2)},`);

  return new NextResponse(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
