"use client";

import { useEffect, useState } from "react";

export default function Countdown({ target }: { target: string }) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  if (now === null) return <div className="countdown" />;

  const diff = Math.max(0, new Date(target).getTime() - now);
  if (diff === 0) return <p className="countdown-done">Hôm nay là ngày vui của chúng mình ♥</p>;

  const parts = [
    ["Ngày", Math.floor(diff / 86400000)],
    ["Giờ", Math.floor(diff / 3600000) % 24],
    ["Phút", Math.floor(diff / 60000) % 60],
    ["Giây", Math.floor(diff / 1000) % 60],
  ] as const;

  return (
    <div className="countdown">
      {parts.map(([label, v]) => (
        <div key={label} className="cd-item">
          <span className="cd-num">{String(v).padStart(2, "0")}</span>
          <span className="cd-label">{label}</span>
        </div>
      ))}
    </div>
  );
}
