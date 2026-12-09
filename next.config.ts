import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Ảnh đã nén sẵn (WebP) → tắt Image Optimization để không dính quota Vercel Hobby
  images: { unoptimized: true },
};

export default nextConfig;
