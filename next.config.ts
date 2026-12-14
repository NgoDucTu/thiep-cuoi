import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Ảnh đã nén sẵn (WebP) → tắt Image Optimization để không dính quota Vercel Hobby
  images: { unoptimized: true },
  // Mã phiên bản theo commit → gắn vào link ảnh/nhạc để Zalo/Messenger không dùng bản cũ đã lưu
  env: { ASSET_VERSION: (process.env.VERCEL_GIT_COMMIT_SHA || "dev").slice(0, 7) },
};

export default nextConfig;
