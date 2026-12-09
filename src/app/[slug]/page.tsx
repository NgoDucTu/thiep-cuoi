import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Invitation from "@/components/Invitation";
import { getGuest } from "@/config/guests";
import { wedding } from "@/config/wedding";

type Props = { params: Promise<{ slug: string }> };

// Khách lấy từ Google Sheet: render lần đầu khi có người mở link, cache lại 60s.
export const revalidate = 60;

export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guest = await getGuest((await params).slug);
  if (!guest) return {};
  const title = `Kính mời ${guest.name} — Thiệp cưới ${wedding.groom.shortName} & ${wedding.bride.shortName}`;
  return { title, openGraph: { title } };
}

export default async function GuestPage({ params }: Props) {
  const guest = await getGuest((await params).slug);
  if (!guest) notFound();
  return <Invitation guest={guest} />;
}
