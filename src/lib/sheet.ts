// Gọi Google Apps Script (Sheet) từ server — URL nằm trong env, không lộ ra client.
const SCRIPT_URL = process.env.GOOGLE_SCRIPT_URL;

export async function sheetPost(payload: Record<string, unknown>) {
  if (!SCRIPT_URL) throw new Error("Chưa cấu hình GOOGLE_SCRIPT_URL");
  const res = await fetch(SCRIPT_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload),
    cache: "no-store",
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.ok) throw new Error(data?.error || "Ghi Google Sheet thất bại");
  return data;
}

export type Wish = { name: string; message: string; time: string };

export async function sheetWishes(): Promise<Wish[]> {
  if (!SCRIPT_URL) return [];
  try {
    const res = await fetch(`${SCRIPT_URL}?action=wishes`, { next: { revalidate: 60 } });
    const data = await res.json();
    return Array.isArray(data?.wishes) ? data.wishes : [];
  } catch {
    return [];
  }
}

export const clean = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);
