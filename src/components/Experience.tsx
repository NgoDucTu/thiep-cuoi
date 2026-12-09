"use client";

import { useEffect, useRef, useState } from "react";
import { wedding } from "@/config/wedding";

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
        <div className="cover-card">
          <p className="eyebrow">Thiệp mời cưới</p>
          <h1 className="script cover-names">
            {wedding.groom.shortName}
            <br />
            <span className="amp">&</span> {wedding.bride.shortName}
          </h1>
          <p className="cover-invite">Trân trọng kính mời</p>
          <p className="cover-guest">{guestName ?? "Bạn và người thương"}</p>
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
