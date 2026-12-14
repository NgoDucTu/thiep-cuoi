import { parseDate } from "@/lib/format";

const DOW = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

/* Lịch tháng cưới, khoanh tim vào ngày cưới */
export default function Calendar({ date }: { date: string }) {
  const { y, m, d } = parseDate(date);
  const first = (new Date(Date.UTC(y, m - 1, 1)).getUTCDay() + 6) % 7; // Thứ 2 = 0
  const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const cells: (number | null)[] = [...Array(first).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];

  return (
    <div className="cal">
      <p className="script cal-title">
        Tháng {m} - {y}
      </p>
      <div className="cal-grid">
        {DOW.map((w) => (
          <span key={w} className="cal-dow">
            {w}
          </span>
        ))}
        {cells.map((n, i) => (
          <span key={i} className={n === d ? "cal-day cal-heart" : "cal-day"}>
            {n ?? ""}
          </span>
        ))}
      </div>
    </div>
  );
}
