import { wedding } from "@/data/wedding";

export default function Protokol() {
  if (wedding.protokol.length === 0) return null;

  return (
    <section className="protokol" id="protokol" aria-labelledby="protokol-title">
      <h2 className="protokol__title" id="protokol-title">
        Informasi untuk Tamu
      </h2>
      <ul className="protokol__list">
        {wedding.protokol.map((item) => (
          <li className="protokol__item" key={item.judul}>
            <article className="protokol__note">
              <h3 className="protokol__heading">{item.judul}</h3>
              <p className="protokol__description">{item.deskripsi}</p>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
