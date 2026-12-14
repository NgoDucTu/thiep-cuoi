const WEEKDAYS = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];

export function parseDate(iso: string) {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  return { y, m, d, weekday: WEEKDAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()] };
}

export function formatDateVi(iso: string) {
  const { y, m, d, weekday } = parseDate(iso);
  return `${weekday}, ${String(d).padStart(2, "0")}.${String(m).padStart(2, "0")}.${y}`;
}

export const mapEmbed = (addr: string) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(addr)}&z=15&output=embed`;

export const mapDirections = (addr: string) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(addr)}`;


/** Thêm ?v=<commit> cho file trong /public — trình duyệt trong app (Zalo, Messenger) cache rất lâu */
export const asset = (src: string) =>
  src && src.startsWith("/") ? `${src}?v=${process.env.ASSET_VERSION}` : src;
