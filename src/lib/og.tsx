import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { wedding } from "@/config/wedding";
import { formatDateVi } from "@/lib/format";

export const ogSize = { width: 1200, height: 630 };

// Tải font có dấu tiếng Việt (chỉ subset ký tự cần dùng). Lỗi mạng → fallback font mặc định.
async function loadFont(family: string, text: string) {
  try {
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=${family}&text=${encodeURIComponent(text)}`)
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    return await (await fetch(url)).arrayBuffer();
  } catch {
    return null;
  }
}

async function loadBackground() {
  const src = wedding.images.og;
  if (!src) return null;
  if (src.startsWith("http")) return src;
  const ext = path.extname(src).slice(1).replace("jpg", "jpeg");
  try {
    const buf = await readFile(path.join(process.cwd(), "public", src));
    return `data:image/${ext};base64,${buf.toString("base64")}`;
  } catch {
    // Trên Vercel thư mục public không nằm cạnh function → lấy ảnh qua URL của web
    return `${wedding.siteUrl}${src}`;
  }
}

export async function renderOg(guestName: string | null) {
  const names = `${wedding.groom.shortName} & ${wedding.bride.shortName}`;
  const invite = guestName ? `Trân trọng kính mời ${guestName}` : "Trân trọng kính mời";
  const date = formatDateVi(wedding.weddingDate);

  const [italic, serif, bg] = await Promise.all([
    loadFont("Playfair+Display:ital,wght@1,500", names),
    loadFont("Playfair+Display", invite + date + "Lễ Thành Hôn"),
    loadBackground(),
  ]);

  const fonts = [
    italic && { name: "Serif", data: italic, style: "italic" as const, weight: 500 as const },
    serif && { name: "Serif", data: serif, style: "normal" as const, weight: 400 as const },
  ].filter(Boolean) as { name: string; data: ArrayBuffer; style: "normal" | "italic"; weight: 400 | 500 }[];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(160deg, #7a1222 0%, #560b17 100%)",
          color: "#fff",
          position: "relative",
        }}
      >
        {bg && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={bg}
            alt=""
            width={1200}
            height={630}
            style={{ position: "absolute", top: 0, left: 0, objectFit: "cover", opacity: 0.3 }}
          />
        )}
        <div
          style={{
            position: "absolute",
            top: 28,
            left: 28,
            right: 28,
            bottom: 28,
            border: "2px solid #e8cfa8",
            borderRadius: 24,
            display: "flex",
          }}
        />
        <div style={{ fontFamily: "Serif", fontSize: 30, letterSpacing: 6, color: "#f4dfc4", display: "flex" }}>
          LỄ THÀNH HÔN
        </div>
        <div style={{ fontFamily: "Serif", fontStyle: "italic", fontWeight: 500, fontSize: 110, color: "#fff", margin: "10px 0", display: "flex" }}>
          {names}
        </div>
        <div style={{ fontFamily: "Serif", fontSize: 40, display: "flex" }}>{invite}</div>
        <div style={{ fontFamily: "Serif", fontSize: 30, marginTop: 18, color: "#f4dfc4", display: "flex" }}>
          {date}
        </div>
      </div>
    ),
    { ...ogSize, fonts: fonts.length ? fonts : undefined },
  );
}
