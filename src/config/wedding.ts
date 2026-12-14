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
    father: "Ông Ngô Văn Thuần",
    mother: "Bà Dương Thị Luỹ",
    address: "Số 75 Đường 35, Thôn Phú Thượng, Xã Kim Anh, TP. Hà Nội",
    photo: "/images/groom.webp",
    intro: "",
  },

  bride: {
    shortName: "Thanh Hải",
    fullName: "Nguyễn Thị Thanh Hải",
    father: "Ông Nguyễn Văn Cận",
    mother: "Bà Nguyễn Thị Toan",
    address: "Số 6 Trung Lương, Hiền Lương, Nội Bài, TP. Hà Nội",
    photo: "/images/bride.webp",
    intro: "",
  },

  // Mốc chính: countdown, lịch tháng (trái tim), vé "Save our date" (giờ VN)
  weddingDate: "2026-12-27T11:30:00+07:00",
  lunarDate: "Tức ngày 19 tháng 11 năm Bính Ngọ",

  quote: "Rất hân hạnh được đón tiếp!",

  // Câu chữ trên thiệp — sửa thoải mái
  copy: {
    ticket: "Mình cưới nhau nhé!",
    heroTagline: "Từ hai người lạ thành người thương, từ người thương thành người nhà.",
    introTitle: "Chuyện của tụi mình",
    introText:
      "Có những người đi ngang qua đời nhau, và có những người ở lại. Tụi mình đã chọn ở lại — và mong ngày vui ấy có bạn cùng chứng kiến.",
    calendarCaption: "Ngày ta về một nhà",
    countdownTitle: "Sắp được gọi nhau là vợ chồng",
    eventsTitle: "Hẹn bạn ở đây nhé",
    eventsText: "Mâm cơm có thể giản dị, nhưng niềm vui sẽ trọn vẹn hơn khi có bạn.",
    albumTitle: "Thương nhau từ những điều nhỏ xíu",
    rsvpTitle: "Bạn sẽ đến chứ?",
    rsvpText: "Một cái gật đầu của bạn giúp nhà mình chuẩn bị chu đáo hơn — từ chỗ ngồi đến phần cơm.",
    wishTitle: "Gửi đôi lời thương",
    wishText: "Lời chúc của bạn sẽ được tụi mình giữ lại, đọc lại vào mỗi dịp kỷ niệm.",
    giftTitle: "Hộp mừng hạnh phúc",
    giftText:
      "Với những người thân yêu ở xa, chưa thể đến chung vui, hoặc muốn gửi quà mừng thuận tiện hơn, tụi mình xin phép để lại thông tin bên dưới.",
    thanksTitle: "Cảm ơn bạn!",
    thanksText:
      "Sự hiện diện của quý khách là niềm vinh hạnh cho gia đình chúng tôi. Cảm ơn bạn đã dành tình cảm và thời gian quý giá để cùng chia sẻ niềm hạnh phúc trong ngày trọng đại này.",
    signOff: "Hẹn gặp bạn — nhớ đến sớm, ăn thật no và cười thật nhiều nhé!",
  },

  // Các lễ — thêm bớt tuỳ ý. mapUrl: dán link Google Maps để nút "Xem bản đồ" chỉ đúng vị trí
  // (để "" thì tìm theo address)
  events: [
    {
      title: "Bữa Cơm Thân Mật",
      side: "Nhà gái",
      time: "15:30",
      date: "2026-12-26",
      lunar: "Tức ngày 18 tháng 11 năm Bính Ngọ",
      place: "Tư gia nhà gái",
      address: "Số 6 Trung Lương, Hiền Lương, Nội Bài, TP. Hà Nội",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=21.254768,105.7896273",
    },
    {
      title: "Bữa Cơm Thân Mật",
      side: "Nhà trai",
      time: "15:30",
      date: "2026-12-26",
      lunar: "Tức ngày 18 tháng 11 năm Bính Ngọ",
      place: "Tư gia nhà trai",
      address: "Số 75 Đường 35, Thôn Phú Thượng, Xã Kim Anh, TP. Hà Nội",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=21.271327,105.792031",
    },
    {
      title: "Lễ Vu Quy",
      side: "Nhà gái",
      time: "09:30",
      date: "2026-12-27",
      lunar: "Tức ngày 19 tháng 11 năm Bính Ngọ",
      place: "Tư gia nhà gái",
      address: "Số 6 Trung Lương, Hiền Lương, Nội Bài, TP. Hà Nội",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=21.254768,105.7896273",
    },
    {
      title: "Lễ Thành Hôn",
      side: "Nhà trai",
      time: "11:30",
      date: "2026-12-27",
      lunar: "Tức ngày 19 tháng 11 năm Bính Ngọ",
      place: "Tư gia nhà trai",
      address: "Số 75 Đường 35, Thôn Phú Thượng, Xã Kim Anh, TP. Hà Nội",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=21.271327,105.792031",
    },
  ],
  images: {
    cover: "/images/hero.webp", // ảnh đầu trang (ngang, hiện khung 4:5 — cắt 2 bên)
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
