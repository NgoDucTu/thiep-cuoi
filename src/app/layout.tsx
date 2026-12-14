import type { Metadata, Viewport } from "next";
import { wedding } from "@/config/wedding";
import { formatDateVi } from "@/lib/format";
import "./globals.css";

const title = `Thiệp cưới ${wedding.groom.shortName} & ${wedding.bride.shortName}`;
const description = `Trân trọng kính mời bạn tới dự lễ cưới của chúng mình — ${formatDateVi(wedding.weddingDate)}`;

export const metadata: Metadata = {
  metadataBase: new URL(wedding.siteUrl),
  title,
  description,
  openGraph: { title, description, type: "website", locale: "vi_VN" },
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
          href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@500;600&family=Playfair+Display:ital,wght@0,400;0,600;1,400;1,500&family=Be+Vietnam+Pro:wght@400;500&display=swap&subset=vietnamese"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
