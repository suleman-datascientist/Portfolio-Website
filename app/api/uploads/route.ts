import { NextRequest, NextResponse } from "next/server";
import { readdir, unlink } from "fs/promises";
import path from "path";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");

// GET /api/uploads — list all uploaded files
export async function GET() {
  try {
    const files = await readdir(UPLOAD_DIR);
    const result: Record<string, string> = {};
    for (const f of files) {
      // filename is "slot.ext", extract slot name
      const slot = f.replace(/\.[^.]+$/, "");
      result[slot] = `/uploads/${f}`;
    }
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({});
  }
}

// DELETE /api/uploads?slot=post-3 — remove a specific upload
export async function DELETE(request: NextRequest) {
  const slot = request.nextUrl.searchParams.get("slot");
  if (!slot) return NextResponse.json({ error: "Missing slot" }, { status: 400 });

  try {
    const files = await readdir(UPLOAD_DIR);
    const match = files.find((f) => f.replace(/\.[^.]+$/, "") === slot);
    if (match) {
      await unlink(path.join(UPLOAD_DIR, match));
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: true });
  }
}
