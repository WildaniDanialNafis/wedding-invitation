import { wedding } from "@/data/wedding";

export default function Penutup() {
  const { pria, wanita } = wedding.couple;

  return (
    <footer className="penutup" id="penutup" aria-labelledby="penutup-title">
      <h2 className="penutup__title" id="penutup-title">
        Sampai Jumpa
      </h2>
      <p className="penutup__message">
        Terima kasih telah meluangkan waktu untuk membaca undangan ini. Doa dan kehadiran Anda akan menjadi kebahagiaan bagi kami.
      </p>
      <p className="penutup__greeting">{wedding.salam.penutup}</p>
      <p className="penutup__couple-names">
        {pria.namaLengkap} &amp; {wanita.namaLengkap}
      </p>
      <p className="penutup__signature">Kami yang berbahagia,</p>
      <ul className="penutup__families">
        {wedding.keluargaMengundang.map((family) => (
          <li className="penutup__family" key={family}>
            {family}
          </li>
        ))}
      </ul>
    </footer>
  );
}
