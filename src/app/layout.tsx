import type { Metadata, Viewport } from "next";
import { wedding } from "@/config/wedding";
import { shareMetadata } from "@/lib/meta";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(wedding.siteUrl),
  ...shareMetadata(null, "/"),
};

export const viewport: Viewport = { themeColor: "#7a1222" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400;1,500&family=Be+Vietnam+Pro:wght@400;500;600&display=swap&subset=vietnamese"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
