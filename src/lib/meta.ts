import type { Metadata } from "next";
import { wedding } from "@/config/wedding";
import { formatDateVi } from "@/lib/format";

const couple = `${wedding.groom.shortName} & ${wedding.bride.shortName}`;
const date = formatDateVi(wedding.weddingDate);
export const siteName = `Thiệp cưới ${couple}`;

/**
 * Thẻ chia sẻ Facebook / Zalo / Messenger cho trang chung và link riêng của khách.
 * Phải dựng đủ openGraph mỗi lần: Next ghi đè cả object openGraph của layout, không gộp từng trường.
 * Ảnh og:image do file opengraph-image.tsx cạnh mỗi trang tự thêm.
 */
export function shareMetadata(guestName: string | null, path: string): Metadata {
  const title = guestName ? `Kính mời ${guestName} — ${siteName}` : siteName;
  const description = guestName
    ? `Trân trọng kính mời ${guestName} tới dự lễ cưới của ${couple} — ${date}. Mở thiệp để xem lịch, địa điểm và gửi lời chúc nhé!`
    : `Trân trọng kính mời bạn tới dự lễ cưới của ${couple} — ${date}. Mở thiệp để xem lịch, địa điểm và gửi lời chúc nhé!`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName, type: "website", locale: "vi_VN" },
    twitter: { card: "summary_large_image", title, description },
    // Link riêng có tên khách → chỉ chặn máy tìm kiếm (Google, Bing). Không dùng thẻ "robots" chung:
    // bot Facebook/Zalo cũng đọc thẻ đó và từ chối lấy ảnh/tiêu đề xem trước (Facebook báo 403).
    ...(guestName && { other: { googlebot: "noindex, nofollow", bingbot: "noindex, nofollow" } }),
  };
}
