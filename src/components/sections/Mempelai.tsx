import Image from "next/image";
import { wedding } from "@/data/wedding";
import type { CoupleMember } from "@/types/wedding";

function CoupleArticle({
  member,
  role,
  headingId,
}: {
  member: CoupleMember;
  role: "Putra" | "Putri";
  headingId: string;
}) {
  return (
    <article className="mempelai__person" aria-labelledby={headingId}>
      <figure className="mempelai__figure">
        <Image
          className="mempelai__photo"
          src={member.foto}
          alt={`Foto ${member.namaLengkap}`}
          width={600}
          height={800}
        />
        <figcaption className="mempelai__caption">
          {member.namaPanggilan}
        </figcaption>
      </figure>
      <h3 className="mempelai__name" id={headingId}>
        {member.namaLengkap} {member.gelar}
      </h3>
      <p className="mempelai__family">
        {role} ke-{member.anakKe} dari {member.namaAyah} &amp; {member.namaIbu}
      </p>
      <a
        className="mempelai__instagram"
        href={member.instagram}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Kunjungi Instagram ${member.namaPanggilan}`}
      >
        Instagram
      </a>
    </article>
  );
}

export default function Mempelai() {
  return (
    <section className="mempelai" id="mempelai" aria-labelledby="mempelai-title">
      <h2 className="mempelai__title" id="mempelai-title">
        Mempelai
      </h2>
      <div className="mempelai__people">
        <CoupleArticle
          member={wedding.couple.pria}
          role="Putra"
          headingId="mempelai-pria-title"
        />
        <CoupleArticle
          member={wedding.couple.wanita}
          role="Putri"
          headingId="mempelai-wanita-title"
        />
      </div>
    </section>
  );
}
