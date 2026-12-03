import { wedding } from "@/data/wedding";
import CopyButton from "@/components/CopyButton";

export default function Hadiah() {
  const { rekening, alamatKado } = wedding;
  const hasDeliveryAddress = Boolean(alamatKado?.alamat.trim());

  if (rekening.length === 0 && !hasDeliveryAddress) return null;

  return (
    <section className="hadiah" id="hadiah" aria-labelledby="hadiah-title">
      <h2 className="hadiah__title" id="hadiah-title">
        Tanda Kasih
      </h2>
      <p className="hadiah__description">
        Kehadiran dan doa Anda sudah sangat berarti. Bagi yang berkenan memberikan tanda kasih,
        informasi berikut dapat digunakan.
      </p>

      {rekening.length > 0 && (
        <ul className="hadiah__accounts">
          {rekening.map((account) => (
            <li className="hadiah__account" key={`${account.bank}-${account.nomor}`}>
              <dl className="hadiah__details">
                <div className="hadiah__detail">
                  <dt>Bank</dt>
                  <dd>{account.bank}</dd>
                </div>
                <div className="hadiah__detail">
                  <dt>Nomor rekening</dt>
                  <dd>{account.nomor}</dd>
                </div>
                <div className="hadiah__detail">
                  <dt>Atas nama</dt>
                  <dd>{account.atasNama}</dd>
                </div>
              </dl>
              <CopyButton value={account.nomor} label={account.bank} />
            </li>
          ))}
        </ul>
      )}

      {hasDeliveryAddress && alamatKado && (
        <div className="hadiah__delivery">
          <h3 className="hadiah__delivery-title">Alamat Pengiriman</h3>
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
      )}
    </section>
  );
}
