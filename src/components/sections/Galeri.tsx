import Image from "next/image";
import { wedding } from "@/data/wedding";

export default function Galeri() {
  if (wedding.galeri.length === 0) return null;

  return (
    <section className="galeri" id="galeri" aria-labelledby="galeri-title">
      <h2 className="galeri__title" id="galeri-title">
        Momen Bersama
      </h2>
      <ul className="galeri__list">
        {wedding.galeri.map((item, index) => (
          <li className="galeri__item" key={`${item.src}-${index}`}>
            <figure className="galeri__figure">
              <Image
                className="galeri__image"
                src={item.src}
                alt={item.alt}
                width={900}
                height={700}
                sizes="(min-width: 1024px) 32rem, (min-width: 600px) 28vw, 92vw"
              />
              {item.caption && (
                <figcaption className="galeri__caption">{item.caption}</figcaption>
              )}
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
