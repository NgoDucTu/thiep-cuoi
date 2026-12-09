"use client";

import { useState } from "react";
import { vietQr } from "@/lib/format";

type Gift = { label: string; bankId: string; bankName: string; accountNo: string; accountName: string };

export default function GiftBox({ gifts, note }: { gifts: Gift[]; note: string }) {
  const [copied, setCopied] = useState("");
  const list = gifts.filter((g) => g.accountNo);

  if (!list.length) return <p className="muted">(Thông tin mừng cưới sẽ được cập nhật)</p>;

  const copy = (v: string) => {
    navigator.clipboard?.writeText(v);
    setCopied(v);
    setTimeout(() => setCopied(""), 1500);
  };

  return (
    <div className="gift-grid">
      {list.map((g) => (
        <div className="gift" key={g.accountNo}>
          <p className="eyebrow">{g.label}</p>
          {g.bankId && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="qr" src={vietQr(g.bankId, g.accountNo, g.accountName, note)} alt={`QR ${g.label}`} loading="lazy" />
          )}
          <p className="gift-bank">{g.bankName}</p>
          <p className="gift-acc">{g.accountNo}</p>
          <p className="muted">{g.accountName}</p>
          <button className="btn btn-outline" onClick={() => copy(g.accountNo)}>
            {copied === g.accountNo ? "Đã sao chép ✓" : "Sao chép số tài khoản"}
          </button>
        </div>
      ))}
    </div>
  );
}
