export default function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Navigasi undangan">
      <ul className="bottom-nav__list">
        <li className="bottom-nav__item">
          <a className="bottom-nav__link" href="#beranda">
            Beranda
          </a>
        </li>
        <li className="bottom-nav__item">
          <a className="bottom-nav__link" href="#mempelai">
            Mempelai
          </a>
        </li>
        <li className="bottom-nav__item">
          <a className="bottom-nav__link" href="#acara">
            Acara
          </a>
        </li>
        <li className="bottom-nav__item">
          <a className="bottom-nav__link" href="#galeri">
            Galeri
          </a>
        </li>
        <li className="bottom-nav__item">
          <a className="bottom-nav__link" href="#ucapan">
            Ucapan
          </a>
        </li>
        <li className="bottom-nav__item">
          <a className="bottom-nav__link" href="#hadiah">
            Hadiah
          </a>
        </li>
      </ul>
    </nav>
  );
}
