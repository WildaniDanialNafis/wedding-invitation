import Image from "next/image";
import { wedding } from "@/data/wedding";

export default function Galeri() {
  return (
    <section className="galeri" id="galeri" aria-labelledby="galeri-title">
      <h2 className="galeri__title" id="galeri-title">
        Galeri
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
              />
              <figcaption className="galeri__caption">{item.alt}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
