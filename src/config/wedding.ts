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
    photo: "/images/groom.webp",
    intro: "", // TODO: vài dòng giới thiệu (tuỳ chọn)
  },

  bride: {
    shortName: "Thanh Hải",
    fullName: "... Thanh Hải", // TODO
    father: "Ông ...", // TODO
    mother: "Bà ...", // TODO
    address: "...", // TODO
    photo: "/images/bride.webp",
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
    cover: "/images/cover.webp", // ảnh nền đầu trang (dọc)
    envelope: ["/images/envelope-1.webp", "/images/envelope-2.webp"], // 2 ảnh polaroid trên phong bì
    calendar: "/images/calendar.webp", // ảnh polaroid cạnh lịch
    og: "/images/og.jpg", // ảnh nền preview Zalo/Facebook (1200x630)
    gallery: [
      "/images/g01.webp", "/images/g02.webp", "/images/g03.webp",
      "/images/g04.webp", "/images/g05.webp", "/images/g06.webp",
      "/images/g07.webp", "/images/g08.webp", "/images/g09.webp",
      "/images/g10.webp", "/images/g11.webp", "/images/g12.webp",
    ], // ảnh thứ 1, 4, 7, 10... hiện khổ ngang rộng
  },

  music: "/music/canon-in-d.mp3",
  // Bản quyền CC BY-SA 4.0 — bắt buộc ghi nguồn (hiện ở cuối thiệp)
  musicCredit: "Nhạc nền: Canon in D (Pachelbel) — guitar: Aitua, CC BY-SA 4.0",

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
