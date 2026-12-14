/* Họa tiết nhánh lá vàng đồng — dùng làm đường phân cách */
export function Flourish({ light = false }: { light?: boolean }) {
  return (
    <svg className={`flourish ${light ? "flourish-light" : ""}`} viewBox="0 0 220 24" aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round">
        <path d="M4 12h74M142 12h74" />
        <path d="M78 12c8-7 16-7 22 0M142 12c-8-7-16-7-22 0" />
        <path d="M78 12c8 7 16 7 22 0M142 12c-8 7-16 7-22 0" />
      </g>
      <g fill="currentColor">
        <path d="M110 4l4 8-4 8-4-8z" />
        <circle cx="100" cy="12" r="1.4" />
        <circle cx="120" cy="12" r="1.4" />
        <path d="M40 12c4-5 9-6 13-5-3 4-8 6-13 5zM180 12c-4-5-9-6-13-5 3 4 8 6 13 5z" />
        <path d="M54 12c4 5 9 6 13 5-3-4-8-6-13-5zM166 12c-4 5-9 6-13 5 3-4 8-6 13-5z" />
      </g>
    </svg>
  );
}

/* Tiêu đề mỗi phần: chữ nhỏ tiếng Anh + tiêu đề viết tay + họa tiết */
export function SectionHead({
  eyebrow,
  title,
  text,
  light = false,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  light?: boolean;
}) {
  return (
    <header className={`sec-head ${light ? "sec-head-light" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h3 className="script sec-title">{title}</h3>
      <Flourish light={light} />
      {text && <p className="sec-text">{text}</p>}
    </header>
  );
}

/* Con dấu song hỷ */
export function Seal({ className = "" }: { className?: string }) {
  return (
    <span className={`seal ${className}`} aria-hidden>
      囍
    </span>
  );
}
