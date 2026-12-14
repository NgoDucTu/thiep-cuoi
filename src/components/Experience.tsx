"use client";

import { useEffect, useRef, useState } from "react";
import { wedding } from "@/config/wedding";
import { parseDate } from "@/lib/format";
import Photo from "./Photo";

const initial = (name: string) => name.trim().split(" ").pop()?.[0] ?? "";
const { d, m, y } = parseDate(wedding.weddingDate);
const dateDot = `${String(d).padStart(2, "0")}.${String(m).padStart(2, "0")}.${y}`;

/* Bìa thiệp + nhạc nền + hoa rơi + hiệu ứng hiện dần khi cuộn */
export default function Experience({
  guestName,
  music,
  children,
}: {
  guestName: string | null;
  music: string;
  children: React.ReactNode;
}) {
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [petals, setPetals] = useState<{ left: number; delay: number; dur: number; size: number }[]>([]);
  const audio = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    setPetals(
      Array.from({ length: 14 }, () => ({
        left: Math.random() * 100,
        delay: Math.random() * 12,
        dur: 9 + Math.random() * 8,
        size: 10 + Math.random() * 10,
      })),
    );
  }, []);

  useEffect(() => {
    document.body.style.overflow = opened ? "" : "hidden";
    if (!opened) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [opened]);

  const open = () => {
    setOpened(true);
    // iOS chặn autoplay → chỉ phát được sau thao tác của người dùng
    audio.current?.play().then(() => setPlaying(true)).catch(() => {});
  };

  const toggle = () => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) a.play().then(() => setPlaying(true)).catch(() => {});
    else {
      a.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      <div className={`cover ${opened ? "cover-open" : ""}`} aria-hidden={opened}>
        <div className="envelope-wrap">
          <div className="env-photos">
            {wedding.images.envelope.map((src, i) => (
              <figure key={src} className={`polaroid env-photo env-photo-${i + 1}`}>
                <Photo src={src} alt="" />
              </figure>
            ))}
          </div>
          <div className="ticket">
            <span className="ticket-stub">
              {wedding.groom.shortName.split(" ").pop()} - {wedding.bride.shortName.split(" ").pop()}
            </span>
            <div>
              <p className="ticket-eyebrow">Save our date</p>
              <p className="ticket-date">{dateDot}</p>
              <p className="script ticket-script">{wedding.copy.ticket}</p>
            </div>
          </div>
          <div className="envelope">
            <div className="env-flap" />
            <span className="wax-seal" aria-hidden>
              囍
            </span>
            <p className="script env-mono">
              {initial(wedding.groom.shortName)}
              <span>&</span>
              {initial(wedding.bride.shortName)}
            </p>
          </div>
        </div>
        <div className="cover-text">
          <p className="cover-invite">Trân trọng kính mời</p>
          <p className="script cover-guest">{guestName ?? "Quý khách"}</p>
          <button className="btn" onClick={open}>
            Mở thiệp
          </button>
        </div>
      </div>

      <div className="petals" aria-hidden>
        {petals.map((p, i) => (
          <span
            key={i}
            style={{
              left: `${p.left}%`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.dur}s`,
              width: p.size,
              height: p.size,
            }}
          />
        ))}
      </div>

      <main>{children}</main>

      {music && (
        <>
          <audio ref={audio} src={music} loop preload="none" />
          <button className={`music-btn ${playing ? "spin" : ""}`} onClick={toggle} aria-label="Bật/tắt nhạc">
            {playing ? "♫" : "♪"}
          </button>
        </>
      )}
    </>
  );
}
