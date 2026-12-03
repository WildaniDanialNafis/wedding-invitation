import { wedding } from "@/data/wedding";

export default function Salam() {
  const { salam } = wedding;

  return (
    <section className="salam" id="salam" aria-labelledby="salam-title">
      <h2 className="salam__title" id="salam-title">
        Dengan Memohon Rahmat-Nya
      </h2>
      <p className="salam__opening">{salam.pembuka}</p>
      <blockquote className="salam__quote">
        <p>{salam.kutipan}</p>
        <cite>{salam.sumberKutipan}</cite>
      </blockquote>
      <p className="salam__invitation">{salam.kalimatUndangan}</p>
    </section>
  );
}
