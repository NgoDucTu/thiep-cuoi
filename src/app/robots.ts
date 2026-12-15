import type { MetadataRoute } from "next";

// Cho phép mọi bot, ghi rõ bot xem trước link của Facebook/Messenger và Zalo
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: ["facebookexternalhit", "Facebot", "Zalo"], allow: "/" },
      { userAgent: "*", allow: "/", disallow: "/api/" },
    ],
  };
}
