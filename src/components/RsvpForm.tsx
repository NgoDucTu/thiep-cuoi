"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "done" | "error";

const SIDES = [
  ["trai", "Nhà trai"],
  ["gai", "Nhà gái"],
] as const;

export default function RsvpForm({
  defaultName,
  defaultSide,
  slug,
}: {
  defaultName: string;
  defaultSide: string;
  slug: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [count, setCount] = useState(1);
  const [sides, setSides] = useState<string[]>(defaultSide ? [defaultSide] : []);
  const toggleSide = (v: string) =>
    setSides((cur) => (cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v]));
  const sideText = SIDES.filter(([v]) => sides.includes(v)).map(([, l]) => l).join(", ");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const body = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...body, slug }),
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error);
      setStatus("done");
    } catch (err) {
      setError((err as Error).message || "Có lỗi xảy ra, vui lòng thử lại");
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <p className="form-success">
        Cảm ơn bạn! Hẹn gặp bạn trong ngày vui của chúng mình ♥
      </p>
    );
  }

  return (
    <form className="form" onSubmit={submit}>
      <input name="website" className="hp" tabIndex={-1} autoComplete="off" />
      <input name="name" placeholder="Tên của bạn *" defaultValue={defaultName} required maxLength={80} />

      <input type="hidden" name="attending" value="yes" />

      <div className="field-row">
        <span className="field-label">Đi cùng mấy người?</span>
        <div className="stepper">
          <button type="button" aria-label="Bớt một người" disabled={count <= 1} onClick={() => setCount((c) => Math.max(1, c - 1))}>
            −
          </button>
          <output aria-live="polite">{count}&nbsp;người</output>
          <button type="button" aria-label="Thêm một người" disabled={count >= 10} onClick={() => setCount((c) => Math.min(10, c + 1))}>
            +
          </button>
        </div>
        <input type="hidden" name="count" value={count} />
      </div>

      <div className="field-row field-col">
        <span className="field-label">Bạn là khách của <small>(chọn được cả hai)</small></span>
        <div className="chips">
          {SIDES.map(([v, label]) => (
            <button
              key={v}
              type="button"
              aria-pressed={sides.includes(v)}
              className={sides.includes(v) ? "chip active" : "chip"}
              onClick={() => toggleSide(v)}
            >
              {label}
            </button>
          ))}
        </div>
        <input type="hidden" name="side" value={sideText} />
      </div>

      <textarea name="note" placeholder="Ghi chú (tuỳ chọn)" rows={2} maxLength={300} />

      {status === "error" && <p className="form-error">{error}</p>}
      <button className="btn" disabled={status === "sending"}>
        {status === "sending" ? "Đang gửi..." : "Gửi xác nhận"}
      </button>
    </form>
  );
}
