import { NextResponse } from "next/server";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { SITE_CONFIG } from "@/config/customize";

export async function GET() {
  const rel = SITE_CONFIG.section4Magazine.videoModal.mp4Src.replace(/^\/+/, "");
  const filePath = path.join(process.cwd(), "public", rel);
  try {
    const data = await readFile(filePath);
    return new NextResponse(data, {
      status: 200,
      headers: {
        "Content-Type": "video/mp4",
        "Content-Disposition": `attachment; filename="${SITE_CONFIG.person.name.toLowerCase()}-birthday-magazine.mp4"`,
        "Content-Length": String(data.byteLength),
      },
    });
  } catch {
    return NextResponse.json({ error: "Video not found" }, { status: 404 });
  }
}
