import { wedding } from "@/data/wedding";
import { createGoogleCalendarUrl } from "@/lib/calendar";
import type { WeddingEvent } from "@/types/wedding";

function EventArticle({ event, index }: { event: WeddingEvent; index: number }) {
  const startDateTime = new Date(
    `${event.tanggal}T${event.jamMulai}:00+07:00`,
  ).toISOString();
  const endDateTime = new Date(
    `${event.tanggal}T${event.jamSelesai}:00+07:00`,
  ).toISOString();
  const coupleNames = `${wedding.couple.pria.namaPanggilan} & ${wedding.couple.wanita.namaPanggilan}`;
  const formattedDate = new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(new Date(`${event.tanggal}T00:00:00+07:00`));

  return (
    <article className="acara__event" aria-labelledby={`acara-event-${index}`}>
      <h3 className="acara__event-title" id={`acara-event-${index}`}>
        {event.judul}
      </h3>
      <p className="acara__date">
        <time dateTime={startDateTime}>
          {event.hari}, {formattedDate}
        </time>
      </p>
      <p className="acara__time">
        <time dateTime={startDateTime}>{event.jamMulai}</time>
        {" – "}
        <time dateTime={endDateTime}>{event.jamSelesai} WIB</time>
      </p>
      <address className="acara__address">
        <strong>{event.namaTempat}</strong>
        <br />
        {event.alamat}
      </address>
      <div className="acara__actions">
        {event.linkMaps.trim() !== "" && (
          <a
            className="acara__map-link"
            href={event.linkMaps}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Buka peta menuju ${event.namaTempat}`}
          >
            Petunjuk Arah
          </a>
        )}
        <a
          className="acara__calendar-link"
          href={createGoogleCalendarUrl(event, coupleNames)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Tambah acara ${event.judul} ke Google Kalender`}
        >
          Tambah ke Kalender
        </a>
      </div>
    </article>
  );
}

export default function Acara() {
  if (wedding.acara.length === 0) return null;

  return (
    <section className="acara" id="acara" aria-labelledby="acara-title">
      <h2 className="acara__title" id="acara-title">
        Rangkaian Acara
      </h2>
      <div className="acara__events">
        {wedding.acara.map((event, index) => (
          <EventArticle key={`${event.judul}-${event.tanggal}`} event={event} index={index} />
        ))}
      </div>
    </section>
  );
}
