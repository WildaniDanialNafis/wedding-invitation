import { wedding } from "@/data/wedding";
import CopyButton from "@/components/CopyButton";

export default function Hadiah() {
  const { alamatKado, rekening } = wedding;

  return (
    <section className="hadiah" id="hadiah" aria-labelledby="hadiah-title">
      <h2 className="hadiah__title" id="hadiah-title">
        Hadiah Pernikahan
      </h2>
      <p className="hadiah__description">
        Doa restu Anda merupakan hadiah yang sangat berarti bagi kami. Bagi yang
        berkenan berbagi tanda kasih, dapat menggunakan informasi berikut.
      </p>

      <ul className="hadiah__accounts">
        {rekening.map((account) => (
          <li className="hadiah__account" key={`${account.bank}-${account.nomor}`}>
            <dl className="hadiah__details">
              <div className="hadiah__detail">
                <dt>Bank</dt>
                <dd>{account.bank}</dd>
              </div>
              <div className="hadiah__detail">
                <dt>Nomor Rekening</dt>
                <dd>{account.nomor}</dd>
              </div>
              <div className="hadiah__detail">
                <dt>Atas Nama</dt>
                <dd>{account.atasNama}</dd>
              </div>
            </dl>
            <CopyButton value={account.nomor} label={account.bank} />
          </li>
        ))}
      </ul>

      <div className="hadiah__delivery">
        <h3 className="hadiah__delivery-title">Kirim Hadiah</h3>
        <address className="hadiah__address">
          <strong>{alamatKado.namaPenerima}</strong>
          <br />
          {alamatKado.alamat}
          {alamatKado.catatan && (
            <>
              <br />
              {alamatKado.catatan}
            </>
          )}
        </address>
      </div>
    </section>
  );
}
