import type { Guest } from "@/config/guests";
import { wedding } from "@/config/wedding";
import { formatDateVi, mapDirections, mapEmbed, parseDate } from "@/lib/format";
import Experience from "./Experience";
import Countdown from "./Countdown";
import Gallery from "./Gallery";
import RsvpForm from "./RsvpForm";
import Wishes from "./Wishes";
import GiftBox from "./GiftBox";
import Photo from "./Photo";

export default function Invitation({ guest }: { guest: Guest | null }) {
  const { groom, bride } = wedding;
  const main = parseDate(wedding.weddingDate);
  const slug = guest?.slug ?? "";

  return (
    <Experience guestName={guest?.name ?? null} music={wedding.music}>
      {/* HERO */}
      <section className="hero">
        <Photo src={wedding.images.cover} alt="Ảnh cưới" className="hero-bg" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="eyebrow">Save the date</p>
          <h1 className="script names">
            {groom.shortName}
            <span className="amp">&</span>
            {bride.shortName}
          </h1>
          <p className="hero-date">
            {String(main.d).padStart(2, "0")} · {String(main.m).padStart(2, "0")} · {main.y}
          </p>
        </div>
      </section>

      {/* LỜI MỜI */}
      <section className="section invite reveal">
        <p className="quote">“{wedding.quote}”</p>
        <div className="families">
          <div>
            <h4>Nhà trai</h4>
            <p>{groom.father}</p>
            <p>{groom.mother}</p>
            <p className="muted">{groom.address}</p>
          </div>
          <div>
            <h4>Nhà gái</h4>
            <p>{bride.father}</p>
            <p>{bride.mother}</p>
            <p className="muted">{bride.address}</p>
          </div>
        </div>
        <p className="eyebrow">Trân trọng báo tin lễ thành hôn của con chúng tôi</p>
        <h2 className="script couple-full">
          {groom.fullName} <span className="amp">&</span> {bride.fullName}
        </h2>
        {guest && (
          <div className="guest-card">
            <p>Trân trọng kính mời</p>
            <p className="guest-name">{guest.name}</p>
            <p>tới dự buổi tiệc chung vui cùng gia đình chúng tôi</p>
          </div>
        )}
      </section>

      {/* CÔ DÂU CHÚ RỂ */}
      <section className="section couple reveal">
        <h3 className="title">Cô dâu & Chú rể</h3>
        <div className="couple-grid">
          {[
            { p: groom, role: "Chú rể" },
            { p: bride, role: "Cô dâu" },
          ].map(({ p, role }) => (
            <div className="person" key={role}>
              <Photo src={p.photo} alt={p.fullName} className="person-photo" />
              <p className="eyebrow">{role}</p>
              <h4 className="script person-name">{p.shortName}</h4>
              {p.intro && <p className="muted">{p.intro}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* NGÀY CƯỚI */}
      <section className="section date reveal">
        <h3 className="title">Ngày chung đôi</h3>
        <p className="big-date">{formatDateVi(wedding.weddingDate)}</p>
        <p className="muted">({wedding.lunarDate})</p>
        <Countdown target={wedding.weddingDate} />
      </section>

      {/* SỰ KIỆN */}
      <section className="section events reveal">
        <h3 className="title">Sự kiện cưới</h3>
        <div className="event-list">
          {wedding.events.map((ev) => (
            <div className="event" key={ev.title + ev.date}>
              <p className="eyebrow">{ev.side}</p>
              <h4>{ev.title}</h4>
              <p className="event-time">
                {ev.time} · {formatDateVi(ev.date)}
              </p>
              <p className="event-place">{ev.place}</p>
              <p className="muted">{ev.address}</p>
              <iframe
                className="map"
                src={mapEmbed(ev.address)}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={ev.title}
              />
              <a className="btn btn-outline" href={mapDirections(ev.address)} target="_blank" rel="noreferrer">
                Chỉ đường
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* ALBUM */}
      <section className="section reveal">
        <h3 className="title">Album ảnh cưới</h3>
        <Gallery images={wedding.images.gallery} />
      </section>

      {/* RSVP */}
      <section className="section rsvp reveal">
        <h3 className="title">Xác nhận tham dự</h3>
        <p className="muted">Sự hiện diện của bạn là niềm vinh hạnh cho gia đình chúng mình.</p>
        <RsvpForm defaultName={guest?.name ?? ""} defaultSide={guest?.side ?? ""} slug={slug} />
      </section>

      {/* LỜI CHÚC */}
      <section className="section reveal">
        <h3 className="title">Gửi lời chúc</h3>
        <Wishes defaultName={guest?.name ?? ""} slug={slug} />
      </section>

      {/* MỪNG CƯỚI */}
      <section className="section reveal">
        <h3 className="title">Hộp mừng cưới</h3>
        <GiftBox gifts={wedding.gifts} note={`Mung cuoi ${groom.shortName} ${bride.shortName}`} />
      </section>

      <footer className="footer">
        <p className="script footer-names">
          {groom.shortName} & {bride.shortName}
        </p>
        <p className="muted">Cảm ơn bạn đã dành thời gian cho chúng mình ♥</p>
      </footer>
    </Experience>
  );
}
