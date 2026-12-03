import { NextResponse } from "next/server";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { SITE_CONFIG } from "@/config/customize";

export const dynamic = "force-dynamic";

export async function GET() {
  const tplPath = path.join(process.cwd(), "src", "templates", "last.html");
  let html = await readFile(tplPath, "utf8");
  const cfg = SITE_CONFIG.section8Messages;

  html = html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${cfg.pageTitle}</title>`)
    .replace('src="/ref/girl3.jpg"', `src="${cfg.avatarImage}"`)
    .replace(/<div class="name">[\s\S]*?<\/div>/, `<div class="name">${cfg.contactName}</div>`)
    .replace(/<div class="sub">[\s\S]*?<\/div>/, `<div class="sub">${cfg.statusSub}</div>`)
    .replace(/<small>[\s\S]*?<\/small>/, `<small>${cfg.footerLabel}</small>`)
    .replace(
      /const MESSAGES = \[[\s\S]*?\];/,
      `const MESSAGES = ${JSON.stringify(cfg.messages, null, 2)};`
    );

  return new NextResponse(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
