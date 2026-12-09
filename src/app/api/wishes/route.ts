import { NextResponse } from "next/server";
import { clean, sheetPost, sheetWishes } from "@/lib/sheet";

export async function GET() {
  return NextResponse.json({ wishes: await sheetWishes() });
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  if (body.website) return NextResponse.json({ ok: true });

  const name = clean(body.name, 80);
  const message = clean(body.message, 500);
  if (!name || !message) {
    return NextResponse.json({ ok: false, error: "Vui lòng nhập tên và lời chúc" }, { status: 400 });
  }

  try {
    await sheetPost({ type: "wish", name, message, slug: clean(body.slug, 80) });
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ ok: false, error: (e as Error).message }, { status: 500 });
  }
}
