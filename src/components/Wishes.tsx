"use client";

import { useEffect, useState } from "react";

type Wish = { name: string; message: string; time: string };

export default function Wishes({ defaultName, slug }: { defaultName: string; slug: string }) {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/wishes")
      .then((r) => r.json())
      .then((d) => setWishes(d.wishes || []))
      .catch(() => {});
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const body = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/wishes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...body, slug }),
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error);
      // hiện ngay lời chúc vừa gửi (danh sách server cập nhật sau ~1 phút)
      setWishes((w) => [{ name: body.name, message: body.message, time: new Date().toISOString() }, ...w]);
      (form.elements.namedItem("message") as HTMLTextAreaElement).value = "";
    } catch (err) {
      setError((err as Error).message || "Có lỗi xảy ra, vui lòng thử lại");
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <form className="form" onSubmit={submit}>
        <input name="website" className="hp" tabIndex={-1} autoComplete="off" />
        <input name="name" placeholder="Tên của bạn *" defaultValue={defaultName} required maxLength={80} />
        <textarea name="message" placeholder="Lời chúc gửi tới cô dâu chú rể *" rows={3} required maxLength={500} />
        {error && <p className="form-error">{error}</p>}
        <button className="btn" disabled={sending}>
          {sending ? "Đang gửi..." : "Gửi lời chúc"}
        </button>
      </form>

      {wishes.length > 0 && (
        <div className="wish-list">
          {wishes.map((w, i) => (
            <div className="wish" key={i}>
              <p className="wish-msg">{w.message}</p>
              <p className="wish-name">— {w.name}</p>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
