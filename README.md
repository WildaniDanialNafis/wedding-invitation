# Undangan Pernikahan Digital

Skeleton undangan pernikahan satu halaman menggunakan Next.js App Router dan TypeScript. Tahap ini berfokus pada struktur komponen, semantic HTML, data, dan logika dasar; belum ada styling antarmuka.

## Menjalankan proyek

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

## Mengganti konten undangan

Ubah data contoh pada `src/data/wedding.ts`. Data pasangan, tanggal, acara, kutipan, kisah, galeri, rekening, alamat kado, protokol, musik, keluarga, dan ucapan awal dibaca oleh komponen dari file tersebut.

- Ganti `couple.pria` dan `couple.wanita` untuk identitas kedua mempelai. `foto` mengarah ke aset dalam folder `public/`.
- Ubah `tanggalAcara` dan item pada `acara` untuk tanggal, jam, lokasi, dan tautan Maps. Tanggal event memakai format `YYYY-MM-DD`, sedangkan jam memakai format `HH:mm`.
- Ganti isi `galeri`, rekening, alamat kado, protokol, musik, keluarga, serta `ucapanAwal` sesuai kebutuhan.
- Tambahkan file musik sendiri di `public/audio/` dan sesuaikan `musik.src`.
- Helper kalender saat ini menggunakan zona waktu WIB (`+07:00` / `Asia/Jakarta`).

## Nama tamu dari WhatsApp

Gunakan parameter `to`, misalnya:

```text
https://domain-undangan.example/?to=Bapak+Ahmad
```

Nama tamu akan dibersihkan dan ditampilkan pada sampul.

## Catatan tahap skeleton

- `src/app/globals.css` hanya berisi reset box-sizing, margin body, dan smooth scroll.
- Foto mempelai dan galeri memakai `public/images/photo-placeholder.svg` sebagai placeholder. Ganti dengan foto asli dan perbarui `src` di `src/data/wedding.ts`.
- Preview Open Graph menggunakan `public/images/og-wedding.png`; ganti dengan gambar final saat proses styling.
- RSVP masih berupa placeholder lokal (`console.log`) di `src/components/sections/Rsvp.tsx`.
- Ucapan hanya tersimpan di state browser dan tidak dikirim ke server.
# wedding-invitation
# wedding-invitation
# wedding-invitation
