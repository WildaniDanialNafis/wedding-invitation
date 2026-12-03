import { wedding } from "@/data/wedding";

export default function KisahCinta() {
  if (wedding.kisahCinta.length === 0) return null;

  return (
    <section
      className="kisah-cinta"
      id="kisah-cinta"
      aria-labelledby="kisah-cinta-title"
    >
      <h2 className="kisah-cinta__title" id="kisah-cinta-title">
        Perjalanan Kami
      </h2>
      <ol className="kisah-cinta__timeline">
        {wedding.kisahCinta.map((story) => (
          <li className="kisah-cinta__item" key={`${story.tahun}-${story.judul}`}>
            <article className="kisah-cinta__story">
              <p className="kisah-cinta__year">{story.tahun}</p>
              <h3 className="kisah-cinta__heading">{story.judul}</h3>
              <p className="kisah-cinta__description">{story.deskripsi}</p>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
