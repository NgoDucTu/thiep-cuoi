// =====================================================================
// TOÀN BỘ NỘI DUNG THIỆP — chỉ cần sửa file này.
// Ảnh: để "" thì web hiện khung placeholder. Điền path trong /public
// (vd "/images/cover.webp") hoặc URL ngoài (Cloudinary...).
// =====================================================================

export const wedding = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://ductu-thanhhai.vercel.app",

  groom: {
    shortName: "Đức Tú",
    fullName: "Ngô Đức Tú",
    father: "Ông ...", // TODO
    mother: "Bà ...", // TODO
    address: "...", // TODO
    photo: "",
    intro: "", // TODO: vài dòng giới thiệu (tuỳ chọn)
  },

  bride: {
    shortName: "Thanh Hải",
    fullName: "... Thanh Hải", // TODO
    father: "Ông ...", // TODO
    mother: "Bà ...", // TODO
    address: "...", // TODO
    photo: "",
    intro: "",
  },

  // Mốc chính dùng cho countdown (giờ VN)
  weddingDate: "2027-01-01T11:00:00+07:00", // TODO
  lunarDate: "Tức ngày ... tháng ... năm Bính Ngọ", // TODO

  quote: "Hai trái tim, một hành trình.",

  // Các lễ: ăn hỏi / vu quy / thành hôn / tiệc cưới — thêm bớt tuỳ ý
  events: [
    {
      title: "Lễ Vu Quy",
      side: "Nhà gái",
      time: "09:00",
      date: "2027-01-01", // TODO
      place: "Tư gia nhà gái", // TODO
      address: "...", // TODO: địa chỉ đầy đủ để hiện bản đồ
    },
    {
      title: "Lễ Thành Hôn",
      side: "Nhà trai",
      time: "11:00",
      date: "2027-01-01", // TODO
      place: "Tư gia nhà trai", // TODO
      address: "...", // TODO
    },
    {
      title: "Tiệc Cưới",
      side: "",
      time: "17:30",
      date: "2027-01-01", // TODO
      place: "Nhà hàng ...", // TODO
      address: "...", // TODO
    },
  ],

  images: {
    cover: "", // ảnh bìa (dọc, ~1080x1600)
    og: "", // ảnh nền preview Zalo/Facebook (1200x630) — để "" thì dùng nền màu
    gallery: ["", "", "", "", "", ""], // thêm bao nhiêu ảnh cũng được
  },

  music: "", // vd "/music/song.mp3"

  // Hộp mừng cưới — mã ngân hàng theo VietQR (VCB, TCB, MB, ACB, BIDV, ICB...)
  gifts: [
    {
      label: "Mừng cưới chú rể",
      bankId: "", // TODO vd "VCB"
      bankName: "", // TODO vd "Vietcombank"
      accountNo: "", // TODO
      accountName: "NGO DUC TU",
    },
    {
      label: "Mừng cưới cô dâu",
      bankId: "",
      bankName: "",
      accountNo: "",
      accountName: "", // TODO
    },
  ],
};

export type WeddingEvent = (typeof wedding.events)[number];
