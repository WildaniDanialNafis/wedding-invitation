# Undangan Pernikahan Digital — Jawa Klasik Keraton

Single-page wedding invitation built with Next.js App Router, TypeScript, React, and Tailwind CSS v4. The visual system uses a canonical CSS token layer and BEM component hooks. Tailwind v4 provides small structural utilities at the shell boundary; themed component styling remains canonical in the BEM layer instead of scattering one-off utilities through the UI.

## Menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`. Untuk validasi sebelum deploy, jalankan `npm run lint`, `npm run typecheck`, lalu `npm run build`. Build produksi memakai Webpack agar jalur release teruji konsisten; server development tetap memakai Turbopack.
 Konten nama, tanggal, tempat, dan keluarga saat ini adalah data dummy untuk pengembangan; ganti sebelum tautan undangan dibagikan kepada tamu.

## Arah Desain

Tema ini mengambil pendekatan **editorial Keraton Jawa**: sogan sebagai bidang utama, kertas krem sebagai media baca, emas kusam sebagai aksen, dan ornamen batik sebagai penanda budaya. Ornamen sengaja dibatasi pada cover, jeda antarseksi, kartu acara, dan penutup. Konten, bukan dekorasi, tetap menjadi pusat perhatian.

## Palet dan Tipografi Canonical

| Token | Nilai | Peran |
|---|---|---|
| `--color-sogan-950` | `#3B2314` | Tinta gelap dan bidang cover/penutup |
| `--color-sogan-700` | `#6B4226` | Teks utama beraksen sogan |
| `--color-gold-500` | `#B8913A` | Garis dan ornamen dekoratif |
| `--color-gold-700` | `#7D5B20` | Aksen teks yang lebih gelap |
| `--color-gold-300` | `#E3C77C` | Teks emas di bidang gelap |
| `--color-paper-100` | `#F3E7CE` | Kertas utama |
| `--color-paper-50` | `#FBF7EE` | Bidang kertas terang/kontrol |
| `--color-earth-100` | `#E8DFCF` | Kanvas luar pada tablet/desktop |
| `--color-earth-700` | `#665343` | Teks sekunder/sekunder |

Tipografi memakai **Cormorant Garamond** untuk ekspresi editorial dan **Lora** untuk membaca serta antarmuka. Ukuran teks memakai scale `--type-*`, ritme menggunakan `--space-*`, lebar baca menggunakan `--measure-copy`, dan komposisi device memakai `--width-*` serta `--page-gutter`. Teks aksen menggunakan token yang lebih gelap daripada emas dekoratif agar kontras tetap memadai. Rasio kontras pasangan teks utama yang diukur: sogan tua/kertas `11.93:1`, sogan/kertas `7.04:1`, teks sekunder/kertas `5.94:1`, aksen gelap/kertas `5.05:1`, dan kertas terang/sogan tua `13.67:1` (seluruhnya memenuhi WCAG AA untuk teks normal). Emas medium dipakai sebagai garis/ornamen, bukan teks kecil.

## Shell per Perangkat

| Device | Lebar | Komposisi |
|---|---:|---|
| Handheld | `≤ 599px` | Edge-to-edge, alur baca vertikal, navigasi bawah aman untuk ibu jari, kontrol mengikuti safe area. |
| Tablet | `600–1023px` | Folio terpusat dengan bingkai tipis dan rail batik. Pada tablet ringkas (`600–839px`), kartu acara memakai satu kolom; pada tablet lebih lebar, kedua acara berdampingan. |
| Desktop | `≥ 1024px` | Panggung editorial dengan grid 12 kolom sebagai alignment rail; section naratif dan interaktif mendapat satu baris penuh, lalu membentuk komposisi internal sesuai tugasnya. Rail ornamen tetap berada di luar bidang baca. |

Semua breakpoint memakai **satu document tree**. Tidak ada duplikasi section atau ID. Urutan DOM tetap menjadi urutan baca untuk keyboard dan pembaca layar.


## Komposisi Section Desktop

Grid utama desktop tetap 12 kolom, tetapi section cerita dan interaksi tidak lagi dipotong menjadi bentang 5–7 kolom yang membuat isi menyempit. Keenam section konten lanjutan memperoleh satu baris penuh dan mengatur layout internalnya sendiri:

| Section | Komposisi mulai 1024px | Alasan UX |
|---|---|---|
| Perjalanan Kami | Judul editorial di kolom kiri; timeline di kanan. Tahun menjadi rel pemindai, sedangkan judul dan narasi mendapat measure baca yang lebar. | Urutan waktu cepat dipahami tanpa membuat setiap cerita menjadi kartu. |
| Konfirmasi Kehadiran | Pengantar di kiri; form di kanan. Nama dan jumlah tamu sejajar, pilihan hadir berada pada satu baris, lalu CTA dan keterangan ditempatkan bersebelahan. | Informasi menjelaskan tujuan form, sementara kontrol tetap punya lebar yang cukup. |
| Sampaikan Doa | Form di kiri; daftar ucapan di kanan. Daftar tidak dikunci pada tinggi tertentu dan bertambah secara natural mengikuti jumlah pesan. | Pengunjung bisa menulis dan membaca doa yang sudah masuk dalam satu konteks. |
| Catatan untuk Tamu | Daftar adaptif menggunakan kolom selebar kontennya; satu catatan tetap dibatasi measure baca, beberapa catatan dapat berdampingan. | Informasi praktis mudah dipindai tanpa dibungkus kartu dekoratif yang seragam. |

Pada ukuran di bawah 1024px, komposisi empat section ini kembali menjadi satu alur vertikal. Tidak ada salinan markup untuk desktop dan mobile; hanya aturan layout yang berubah.

## Penggunaan Referensi

Komposisi informasi mengambil inspirasi dari dua referensi yang diberikan:

- [Wedding by Ram Patra](https://wedding.rampatra.com/) menyajikan kisah pasangan sebagai narasi, rangkaian acara yang dikelompokkan berdasarkan hari, dress code yang terhubung dengan acara, kemudian galeri, lokasi, dan RSVP. Yang diadaptasi adalah kejelasan kelompok informasi dan urutan konteksnya.
- [iammapping/wedding](https://github.com/iammapping/wedding) mendeskripsikan solusi undangan WeChat serta layar interaktif acara; dokumentasinya memisahkan undangan, check-in, kiriman ucapan, galeri, dan peta. Yang diadaptasi adalah pemisahan fungsi interaksi tersebut. Repositori ini bukan sumber layout desktop modern, sehingga struktur Sails/jQuery dan implementasi lamanya tidak diadopsi.

## Sistem Desain

- `src/styles/tokens.css`: token primitive dan semantic untuk warna, surface, teks, border, elevation, typography, spacing, layout, target size, motion, dan z-index. Ini adalah sumber canonical.
- `@theme inline` di `tokens.css`: jembatan token yang sama ke Tailwind CSS v4.
- `src/styles/theme.css`: base typography dan BEM component styles.
- `src/styles/shells.css`: layout khusus handheld, tablet, dan desktop.
- `src/app/globals.css`: import stylesheet, reset box-sizing, margin body, dan smooth scroll.

**Aturan kontribusi:** jangan menulis warna langsung di stylesheet komponen. Tambahkan atau gunakan semantic token di `tokens.css`, kemudian referensikan token tersebut dari komponen.

## Konsep UI/UX yang Diterapkan

1. **Information architecture dan progressive disclosure** — cover menjadi ambang masuk; konten utama baru ditampilkan setelah tombol dibuka.
2. **Visual hierarchy** — nama pasangan, tanggal, lokasi, waktu, dan CTA mendapat bobot visual yang berbeda sesuai kepentingannya.
3. **Gestalt: proximity, alignment, similarity, figure-ground** — informasi satu acara dikelompokkan; pasangan mempelai disejajarkan; bidang kertas dan sogan memisahkan konteks tanpa membuat setiap bagian menjadi kartu.
4. **Editorial grid dan rhythm** — desktop memakai grid 12 kolom sebagai alignment system, bukan memaksa setiap section ke kolom sempit. Konten naratif dan interaktif memakai lebar penuh lalu dipecah secara internal sesuai fungsinya; mobile dan tablet mempertahankan alur baca vertikal.
5. **Responsive/adaptive design** — tiap kelas device memiliki komposisi sendiri, bukan sekadar mengecilkan desktop.
6. **Fitts's Law dan mobile ergonomics** — target interaktif minimal 44px, navigasi di area ibu jari, dan safe-area inset untuk perangkat modern.
7. **Hick-Hyman Law** — navigasi hanya memuat tujuan yang tersedia dan penting; pilihan RSVP dibuat menjadi tiga opsi yang mudah dibandingkan.
8. **Affordance, signifier, dan feedback** — tautan lokasi/kalender, tombol salin, status RSVP, status ucapan, focus ring, hover, dan active navigation memberi petunjuk tindakan.
9. **Accessibility by default** — semantic landmarks tetap tunggal, focus-visible jelas, label form, ukuran target, kontras token, reduced motion, dan navigasi dengan `aria-current`.
10. **Progressive enhancement** — section terlihat secara default; scroll reveal hanya aktif setelah JavaScript siap. Jika observer tidak tersedia atau reduced motion aktif, konten tetap terlihat.
11. **Performance-aware imagery** — gambar memakai `next/image`, dimensi eksplisit, dan `sizes` yang sesuai komposisi device.
12. **Design tokens dan atomic thinking** — primitive → semantic token → BEM component → section/organism → device shell. Satu keputusan visual memiliki satu sumber canonical.
13. **Consistency and standards** — bentuk kontrol, ukuran interaksi, focus behavior, spacing scale, dan gaya heading mengikuti aturan yang sama.
14. **Jakob’s Law dan Nielsen heuristics** — pola tautan, form, navigasi, dan feedback mengikuti kebiasaan web yang mudah dikenali; status sistem selalu diberi umpan balik, tindakan berisiko dibatasi oleh validasi, dan pengguna tetap memegang kontrol pemutar musik.
15. **Cognitive load dan chunking** — informasi acara, data rekening, dan detail keluarga dikelompokkan menurut konteks sehingga lebih mudah dipindai.
16. **Content-first minimalism** — tidak ada gradient dekoratif, emoji, kartu seragam dengan shadow generik, atau animasi yang mengalihkan perhatian.

## Pemetaan Atomic Design

- **Atoms:** token warna/tipografi/spacing semantic, focus ring, kontrol aksi, kontrol field, dan primitive ikon.
- **Molecules:** `CopyButton`, `MusicPlayer`, pasangan label-input, pilihan RSVP, dan blok detail acara/rekening.
- **Organisms:** bagian seperti `Mempelai`, `Acara`, `RSVP`, `Ucapan`, dan `Galeri`.
- **Template:** `DeviceShell` dan tiga aturan komposisi di `shells.css`.
- **Page:** `HomePage`, yang merakit section dalam satu alur baca.

Komponen tidak dipecah menjadi atom React yang terlalu kecil hanya demi mengikuti diagram. Batas komponen mengikuti penggunaan ulang, state, dan tanggung jawab UI yang nyata.

## Struktur Styling

```text
src/
  styles/
    tokens.css   # canonical design tokens + Tailwind theme bridge
    theme.css    # base styles + component styling
    shells.css   # handheld / tablet / desktop compositions
  components/
    DeviceShell.tsx
    BottomNav.tsx
    ScrollReveal.tsx
    sections/
```

## Mengganti Konten

Ubah `src/data/wedding.ts`. Nama pasangan, keluarga, tanggal, acara, foto, galeri, rekening, alamat kado, musik, kisah, dan ucapan awal terpusat di file tersebut. Komponen tidak perlu diedit untuk mengganti konten. Field opsional yang belum diisi akan menyembunyikan link atau section terkait agar tidak menampilkan placeholder yang tampak fungsional. Data nama, alamat, jadwal, dan tempat di repositori ini adalah contoh; verifikasi seluruhnya sebelum publikasi.

Letakkan foto di `public/images/` dan musik di `public/audio/`, lalu sesuaikan path di `wedding.ts`.

## Catatan Integrasi

RSVP masih berupa pratinjau `console.log`, sedangkan ucapan hanya tersimpan di state halaman selama sesi berlangsung. Keduanya belum dikirim atau disimpan ke server. Komponen musik, galeri, hadiah, dan tautan Instagram hanya ditampilkan setelah sumber konten nyata diisi; data kosong tidak menghasilkan kontrol atau section yang tidak berfungsi.


## Metadata WhatsApp

Saat deploy, salin `.env.example` menjadi `.env.local`, lalu isi `NEXT_PUBLIC_SITE_URL` dengan URL publik undangan, misalnya `https://undangan.domain-anda.id`. Nilai ini dipakai sebagai `metadataBase` agar Open Graph image menggunakan alamat absolut yang benar saat tautan dibagikan. Tanpa konfigurasi, proyek memakai `http://localhost:3000` untuk lingkungan lokal.


## Aturan Komponen Berbasis Tujuan

| Komponen | Alasan ditampilkan | Aturan jika datanya belum tersedia |
|---|---|---|
| Cover | Membuka undangan dan mengenali tamu | Selalu tampil |
| Salam | Memberi konteks dan doa pembuka | Selalu tampil |
| Mempelai | Memperkenalkan kedua mempelai dan keluarga | Tautan Instagram disembunyikan sampai URL asli diisi |
| Acara | Memberi tanggal, jam, alamat, peta, dan kalender | Section dan tautan navigasi disembunyikan jika tidak ada acara; peta disembunyikan jika URL belum diisi |
| Countdown | Menunjukkan sisa waktu menuju akad | Menampilkan status setelah tanggal terlewati |
| Kisah | Memberi konteks perjalanan pasangan | Section disembunyikan jika daftar cerita kosong |
| Galeri | Menampilkan foto yang memang tersedia | Tidak ada galeri sampai foto asli ditambahkan |
| RSVP | Mengumpulkan jawaban kehadiran | Status diberi label pratinjau; belum terkirim ke server |
| Ucapan | Menampung doa dari tamu | State lokal dijelaskan; tidak ada testimoni fiktif |
| Hadiah | Memberi detail transfer atau alamat pengiriman | Disembunyikan sampai rekening/alamat nyata diisi |
| Protokol | Menyampaikan informasi praktis | Item kosong tidak ditampilkan |
| Musik | Memberi kontrol atas audio undangan | Tombol tidak muncul sebelum file audio dan judul tersedia |
| Navigasi | Mempercepat akses ke bagian yang tersedia | Link opsional hanya muncul bila section target tersedia; posisi aktif mengikuti section yang sedang dibaca |

Tidak ada tombol dekoratif yang tidak melakukan tindakan. Ornamen kartu acara dibatasi pada garis sudut agar tidak bersinggungan dengan teks dan CTA; pola berulang tidak ditempatkan di belakang informasi penting. Tautan media sosial, pemutar musik, galeri, dan informasi hadiah tidak memakai URL atau data contoh yang tampak siap dipakai. Tombol salin mencoba Clipboard API lebih dulu dan memakai fallback saat aksesnya ditolak atau tidak tersedia.

## Arsitektur Shell per Perangkat

Bingkai presentasi dipisahkan menjadi tiga komponen khusus:

- `src/components/shells/MobileShell.tsx` — garis tepi ringan untuk layar ponsel dan bidang baca penuh (hingga 599px).
- `src/components/shells/TabletShell.tsx` — bingkai folio dengan ornamen sisi yang tenang (600–1023px).
- `src/components/shells/DesktopShell.tsx` — panggung editorial dengan ornamen sisi dan komposisi 12 kolom (1024px ke atas).

`DeviceShell.tsx` menyusun shell presentasi tersebut di sekitar satu dokumen undangan. Bagian tidak diduplikasi: ID tetap unik, form hanya memiliki satu state, navigasi anchor tetap konsisten, dan teknologi bantu memperoleh satu urutan baca. Dekorasi shell ditampilkan melalui media query CSS.

## Sistem Tipografi

Hanya dua keluarga font yang digunakan:

- **Cormorant Garamond** — nama pada cover, judul bagian, nama pasangan, judul acara, penanda timeline, angka countdown, dan tanda tangan penutup. Gaya italic dipakai pada momen ekspresif seperti nama cover, kutipan, tahun timeline, dan nama pasangan di penutup.
- **Lora** — isi teks, tanggal, alamat, kontrol form, navigasi, tombol, caption, dan label utilitas.

Penggunaan per bagian sengaja dibedakan melalui ukuran, bobot, dan gaya, bukan dengan menambah keluarga font:

| Bagian | Peran tipografi | Tujuan |
|---|---|---|
| Cover | Cormorant Garamond italic untuk nama; Lora uppercase untuk eyebrow/tanggal | Menciptakan kesan pembuka yang sakral tanpa mengorbankan keterbacaan informasi. |
| Salam | Lora untuk kutipan dan isi; Cormorant untuk atribusi/cite | Membuat kutipan terasa tenang, sementara sumbernya punya penekanan. |
| Mempelai | Cormorant untuk nama; Lora untuk asal keluarga | Nama menjadi fokus, detail keluarga tetap mudah dibaca. |
| Acara | Cormorant untuk judul acara/tempat; Lora untuk waktu, alamat, dan CTA | Membedakan nama seremonial dari informasi praktis. |
| Countdown | Cormorant untuk angka; Lora untuk label satuan | Angka menjadi fokus, label tetap jelas. |
| Kisah | Cormorant italic untuk tahun; Lora untuk narasi | Membentuk ritme timeline tanpa menambah ornamen. |
| Galeri, RSVP, Ucapan | Lora sebagai bahasa utama; Cormorant hanya untuk judul section/nama pengirim | Menjaga bagian interaktif tetap jelas dan akrab. |
| Hadiah dan Protokol | Cormorant untuk subjudul; Lora untuk detail dan instruksi | Mengutamakan pemindaian informasi praktis. |
| Penutup | Cormorant italic untuk nama pasangan; Lora untuk pesan dan keluarga | Menjadikan nama pasangan sebagai tanda tangan visual. |

Token peran canonical adalah `--font-display`, `--font-reading-family`, dan `--font-interface-family` di `src/styles/tokens.css`. `theme.css` menghubungkannya ke variabel yang dihasilkan `next/font` pada `body`. Peran antarmuka sengaja menggunakan Lora, bukan keluarga font ketiga. Tailwind mengekspos peran yang sama melalui utilitas `font-serif`, `font-reading`, dan `font-ui`. Variasi antarbagiannya berasal dari ukuran, bobot, dan gaya, bukan dari terlalu banyak jenis huruf.

## Pengujian Responsif

Layout disusun dengan pendekatan mobile-first dan diperiksa melalui emulasi viewport headless pada lebar 320, 360, 390, 430, 600, 720, 768, 839, 840, 1023, 1024, 1199, 1200, 1280, 1440, dan 1920 CSS pixels. Titik transisi utama berada di 599/600px, 839/840px, dan 1023/1024px. Tidak ditemukan horizontal overflow pada ukuran uji tersebut. Pengujian perangkat fisik dan browser berbeda tetap diperlukan sebagai QA penerimaan.
