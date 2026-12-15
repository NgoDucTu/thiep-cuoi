import { ogSize, renderOg } from "@/lib/og";
import { siteName } from "@/lib/meta";

export const alt = siteName;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg(null);
}
