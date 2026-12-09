// =====================================================================
// DANH SÁCH KHÁCH — lấy động từ tab "Khach" của Google Sheet.
// Thêm 1 dòng (Tên + Bên) trên Sheet → Slug và Link tự điền → ~1 phút sau link chạy.
// Không cần sửa code hay deploy lại.
// =====================================================================
import { cache } from "react";

export type Guest = {
  slug: string;
  name: string; // hiện trên thiệp: "Trân trọng kính mời {name}"
  side: "trai" | "gai" | "";
};

const SCRIPT_URL = process.env.GOOGLE_SCRIPT_URL;

/** Cache 60s phía Vercel: sửa Sheet xong tối đa ~1 phút là web cập nhật. */
export const getGuests = cache(async (): Promise<Guest[]> => {
  if (!SCRIPT_URL) return [];
  try {
    const res = await fetch(`${SCRIPT_URL}?action=guests`, { next: { revalidate: 60 } });
    const data = await res.json();
    return Array.isArray(data?.guests) ? data.guests : [];
  } catch {
    return [];
  }
});

export async function getGuest(slug: string): Promise<Guest | null> {
  const s = decodeURIComponent(slug).toLowerCase();
  return (await getGuests()).find((g) => g.slug === s) ?? null;
}
