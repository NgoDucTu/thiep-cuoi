"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "done" | "error";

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
  const [attending, setAttending] = useState("yes");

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
        {attending === "yes"
          ? "Cảm ơn bạn! Hẹn gặp bạn trong ngày vui của chúng mình ♥"
          : "Cảm ơn bạn đã báo! Tiếc quá, mong được gặp bạn dịp khác ♥"}
      </p>
    );
  }

  return (
    <form className="form" onSubmit={submit}>
      <input name="website" className="hp" tabIndex={-1} autoComplete="off" />
      <input name="name" placeholder="Tên của bạn *" defaultValue={defaultName} required maxLength={80} />

      <div className="radio-group">
        <label className={attending === "yes" ? "active" : ""}>
          <input type="radio" name="attending" value="yes" checked={attending === "yes"} onChange={() => setAttending("yes")} />
          Mình sẽ đến
        </label>
        <label className={attending === "no" ? "active" : ""}>
          <input type="radio" name="attending" value="no" checked={attending === "no"} onChange={() => setAttending("no")} />
          Rất tiếc, không thể
        </label>
      </div>

      {attending === "yes" && (
        <select name="count" defaultValue="1">
          {[1, 2, 3, 4, 5].map((n) => (
            <option key={n} value={n}>
              {n} người
            </option>
          ))}
        </select>
      )}

      <select name="side" defaultValue={defaultSide}>
        <option value="">Bạn là khách của...</option>
        <option value="trai">Nhà trai</option>
        <option value="gai">Nhà gái</option>
      </select>

      <textarea name="note" placeholder="Ghi chú (tuỳ chọn)" rows={2} maxLength={300} />

      {status === "error" && <p className="form-error">{error}</p>}
      <button className="btn" disabled={status === "sending"}>
        {status === "sending" ? "Đang gửi..." : "Gửi xác nhận"}
      </button>
    </form>
  );
}
