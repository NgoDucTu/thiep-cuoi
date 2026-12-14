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
import { Flourish, Seal, SectionHead } from "./Ornament";

const dot = (iso: string) => {
  const { d, m, y } = parseDate(iso);
  return `${String(d).padStart(2, "0")}.${String(m).padStart(2, "0")}.${y}`;
};

export default function Invitation({ guest }: { guest: Guest | null }) {
  const { groom, bride, copy } = wedding;
  const slug = guest?.slug ?? "";
  const main = parseDate(wedding.weddingDate);

  return (
    <Experience guestName={guest?.name ?? null} music={wedding.music}>
      {/* HERO */}
      <section className="hero">
        <Photo src={wedding.images.cover} alt="Ảnh cưới" className="hero-bg" />
        <div className="hero-overlay" />
        <div className="hero-frame" />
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

      {/* CÂU CHUYỆN */}
      <section className="intro reveal">
        <p className="intro-tagline">“{copy.heroTagline}”</p>
        <Flourish />
        <h2 className="script intro-title">{copy.introTitle}</h2>
        <p className="intro-text">{copy.introText}</p>
      </section>

      {/* LỊCH */}
      <section className="band cal-band reveal">
        <figure className="polaroid tilt-l cal-photo">
          <Photo src={wedding.images.calendar} alt="Khoảnh khắc" />
          <figcaption className="script">{copy.calendarCaption}</figcaption>
        </figure>
        <Calendar date={wedding.weddingDate} />
      </section>

      {/* LỜI MỜI */}
      <section className="section invite reveal">
        <Seal className="seal-gold" />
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
          <span className="families-line" aria-hidden />
          <div>
            <h4>Nhà gái</h4>
            <p>{bride.father}</p>
            <p>{bride.mother}</p>
            {bride.address && <p className="addr">{bride.address}</p>}
          </div>
        </div>

        <p className="caps">Trân trọng báo tin lễ thành hôn của con chúng tôi</p>
        <p className="full-names">
          <span>{groom.fullName}</span>
          <span className="script">&</span>
          <span>{bride.fullName}</span>
        </p>
      </section>

      {/* ĐẾM NGƯỢC */}
      <section className="section date reveal">
        <SectionHead eyebrow="Countdown" title={copy.countdownTitle} />
        <p className="big-date">
          {main.weekday} · {dot(wedding.weddingDate)}
        </p>
        <p className="muted">({wedding.lunarDate})</p>
        <Countdown target={wedding.weddingDate} />
        <p className="quote">{wedding.quote}</p>
      </section>

      {/* SỰ KIỆN */}
      <section className="section events reveal">
        <SectionHead eyebrow="Wedding events" title={copy.eventsTitle} text={copy.eventsText} />
        <div className="event-list">
          {wedding.events.map((ev) => (
            <div className="event" key={ev.title + ev.side + ev.date}>
              <Seal className="event-seal" />
              {ev.side && <p className="event-side">{ev.side}</p>}
              <p className="script event-title">{ev.title}</p>
              <div className="event-when">
                <span>{ev.time}</span>
                <span className="event-date">
                  <b>{parseDate(ev.date).d}</b>
                  <small>
                    Tháng {parseDate(ev.date).m}
                    <br />
                    {parseDate(ev.date).y}
                  </small>
                </span>
                <span>{parseDate(ev.date).weekday}</span>
              </div>
              {ev.lunar && <p className="event-lunar">{ev.lunar}</p>}
              <p className="event-place">{ev.place}</p>
              <p className="event-addr">{ev.address}</p>
              <a className="btn btn-light" href={ev.mapUrl || mapDirections(ev.address)} target="_blank" rel="noreferrer">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden>
                  <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
                </svg>
                Xem bản đồ
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* ALBUM */}
      <section className="section album reveal">
        <SectionHead eyebrow="Our moments" title={copy.albumTitle} />
        <Gallery images={wedding.images.gallery} />
      </section>

      {/* RSVP */}
      <section className="section rsvp reveal">
        <SectionHead eyebrow="RSVP" title={copy.rsvpTitle} text={copy.rsvpText} />
        <RsvpForm defaultName={guest?.name ?? ""} defaultSide={guest?.side ?? ""} slug={slug} />
      </section>

      {/* LỜI CHÚC */}
      <section className="section wishes reveal">
        <SectionHead eyebrow="Guestbook" title={copy.wishTitle} text={copy.wishText} />
        <Wishes defaultName={guest?.name ?? ""} slug={slug} />
      </section>

      {/* MỪNG CƯỚI */}
      <section className="section reveal">
        <SectionHead eyebrow="Gift box" title={copy.giftTitle} text={copy.giftText} />
        <GiftBox gifts={wedding.gifts} note={`Mung cuoi ${groom.shortName} ${bride.shortName}`} />
      </section>

      <footer className="footer">
        <Seal className="seal-footer" />
        <SectionHead eyebrow="Thank you" title={copy.thanksTitle} light />
        <p className="footer-text">{copy.thanksText}</p>
        <p className="footer-signoff">{copy.signOff}</p>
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
