import { NextResponse } from "next/server";
import { clean, sheetPost } from "@/lib/sheet";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  if (body.website) return NextResponse.json({ ok: true }); // honeypot chống bot

  const name = clean(body.name, 80);
  const attending = body.attending === "yes" ? "Có" : body.attending === "no" ? "Không" : "";
  const count = Math.min(Math.max(parseInt(body.count, 10) || 1, 1), 10);
  if (!name || !attending) {
    return NextResponse.json({ ok: false, error: "Vui lòng nhập tên và lựa chọn tham dự" }, { status: 400 });
  }

  try {
    await sheetPost({
      type: "rsvp",
      name,
      attending,
      count: attending === "Có" ? count : 0,
      side: clean(body.side, 20),
      note: clean(body.note, 300),
      slug: clean(body.slug, 80),
    });
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ ok: false, error: (e as Error).message }, { status: 500 });
  }
}
