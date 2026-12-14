import type { Guest } from "@/config/guests";
import { wedding } from "@/config/wedding";
import { mapDirections, parseDate } from "@/lib/format";
import Experience from "./Experience";
import Calendar from "./Calendar";
import Countdown from "./Countdown";
import Gallery from "./Gallery";
import RsvpForm from "./RsvpForm";
import Wishes from "./Wishes";
import GiftBox from "./GiftBox";
import Photo from "./Photo";

const dot = (iso: string) => {
  const { d, m, y } = parseDate(iso);
  return `${String(d).padStart(2, "0")}.${String(m).padStart(2, "0")}.${y}`;
};

export default function Invitation({ guest }: { guest: Guest | null }) {
  const { groom, bride } = wedding;
  const slug = guest?.slug ?? "";
  const main = parseDate(wedding.weddingDate);

  return (
    <Experience guestName={guest?.name ?? null} music={wedding.music}>
      {/* HERO */}
      <section className="hero">
        <Photo src={wedding.images.cover} alt="Ảnh cưới" className="hero-bg" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="eyebrow">Save our date</p>
          <h1 className="script names">
            <span>{groom.shortName}</span>
            <span className="amp">&</span>
            <span>{bride.shortName}</span>
          </h1>
          <p className="hero-date">{dot(wedding.weddingDate)}</p>
        </div>
      </section>

      <section className="intro reveal">
        <p className="intro-names">
          {groom.shortName} & {bride.shortName}
        </p>
        <p className="intro-date">{dot(wedding.weddingDate)}</p>
      </section>

      {/* LỊCH */}
      <section className="band cal-band reveal">
        <figure className="polaroid tilt-l cal-photo">
          <Photo src={wedding.images.calendar} alt="Khoảnh khắc" />
          <figcaption className="script">Moments</figcaption>
        </figure>
        <Calendar date={wedding.weddingDate} />
      </section>

      {/* LỜI MỜI */}
      <section className="section invite reveal">
        <p className="caps">Trân trọng kính mời</p>
        <p className="script invite-guest">{guest?.name ?? "Quý khách"}</p>
        <p className="caps">Dành thời gian quý giá đến tham dự lễ cưới</p>
        <h2 className="couple-names">
          <span>{groom.shortName}</span>
          <span className="script amp-big">&</span>
          <span>{bride.shortName}</span>
        </h2>

        <div className="couple-photos">
          <figure className="polaroid tilt-l">
            <Photo src={groom.photo} alt={groom.fullName} />
            <figcaption className="script">Chú rể</figcaption>
          </figure>
          <figure className="polaroid tilt-r">
            <Photo src={bride.photo} alt={bride.fullName} />
            <figcaption className="script">Cô dâu</figcaption>
          </figure>
        </div>

        <div className="families">
          <div>
            <h4>Nhà trai</h4>
            <p>{groom.father}</p>
            <p>{groom.mother}</p>
            {groom.address && <p className="addr">{groom.address}</p>}
          </div>
          <div>
            <h4>Nhà gái</h4>
            <p>{bride.father}</p>
            <p>{bride.mother}</p>
            {bride.address && <p className="addr">{bride.address}</p>}
          </div>
        </div>

        <p className="caps">Trân trọng báo tin lễ thành hôn của con chúng tôi</p>
        <p className="full-names">
          {groom.fullName} <span className="script">&</span> {bride.fullName}
        </p>
      </section>

      {/* ĐẾM NGƯỢC */}
      <section className="section date reveal">
        <h3 className="title">Ngày chung đôi</h3>
        <p className="big-date">
          {main.weekday} · {dot(wedding.weddingDate)}
        </p>
        <p className="muted">({wedding.lunarDate})</p>
        <Countdown target={wedding.weddingDate} />
        <p className="quote">“{wedding.quote}”</p>
      </section>

      {/* SỰ KIỆN */}
      <section className="section events reveal">
        <h3 className="title">Buổi tiệc chung vui</h3>
        <div className="event-list">
          {wedding.events.map((ev) => (
            <div className="event" key={ev.title + ev.side + ev.date}>
              <p className="event-title">{ev.title}</p>
              {ev.side && <p className="event-side">{ev.side}</p>}
              <p className="event-when">
                Được tổ chức vào lúc <b>{ev.time}</b> - {parseDate(ev.date).weekday}
              </p>
              <p className="event-date">{dot(ev.date)}</p>
              {ev.lunar && <p className="event-lunar">({ev.lunar})</p>}
              <span className="pin" aria-hidden>
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
                </svg>
              </span>
              <p className="event-place">{ev.place}</p>
              <p className="event-addr">{ev.address}</p>
              <a className="btn btn-light" href={ev.mapUrl || mapDirections(ev.address)} target="_blank" rel="noreferrer">
                Xem bản đồ
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* ALBUM */}
      <section className="section album reveal">
        <h3 className="script album-title">We keep this love in a photograph</h3>
        <Gallery images={wedding.images.gallery} />
      </section>

      {/* RSVP */}
      <section className="section rsvp reveal">
        <h3 className="title">Xác nhận tham dự</h3>
        <p className="caps small">
          Hãy xác nhận sự có mặt của quý khách để gia đình chúng tôi chuẩn bị đón tiếp một cách chu đáo nhất. Trân trọng!
        </p>
        <RsvpForm defaultName={guest?.name ?? ""} defaultSide={guest?.side ?? ""} slug={slug} />
      </section>

      {/* LỜI CHÚC */}
      <section className="section reveal">
        <h3 className="title">Gửi lời chúc</h3>
        <Wishes defaultName={guest?.name ?? ""} slug={slug} />
      </section>

      {/* MỪNG CƯỚI */}
      <section className="section reveal">
        <h3 className="script album-title">Gửi quà mừng cưới</h3>
        <p className="caps small">
          Với những người thân yêu ở xa, chưa thể đến chung vui, hoặc muốn gửi quà mừng theo một cách thuận tiện hơn,
          chúng mình xin phép để lại thông tin bên dưới.
        </p>
        <GiftBox gifts={wedding.gifts} note={`Mung cuoi ${groom.shortName} ${bride.shortName}`} />
      </section>

      <footer className="footer">
        <p className="script footer-title">Lời cảm ơn!</p>
        <p className="footer-text">
          Cảm ơn quý khách đã dành tình cảm cho gia đình chúng tôi! Sự hiện diện của quý khách chính là món quà ý nghĩa
          nhất, gia đình chúng tôi vô cùng trân quý khi được cùng quý khách chia sẻ niềm hạnh phúc trong ngày trọng đại
          này.
        </p>
        <p className="script footer-names">
          <span>{groom.shortName}</span>
          <span className="amp">&</span>
          <span>{bride.shortName}</span>
        </p>
        {wedding.musicCredit && <p className="credit">{wedding.musicCredit}</p>}
      </footer>
    </Experience>
  );
}
