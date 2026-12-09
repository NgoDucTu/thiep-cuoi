import { getGuest } from "@/config/guests";
import { ogSize, renderOg } from "@/lib/og";

export const alt = "Thiệp cưới";
export const size = ogSize;
export const contentType = "image/png";
export const revalidate = 60;

export function generateStaticParams() {
  return [];
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const guest = await getGuest((await params).slug);
  return renderOg(guest?.name ?? null);
}
