import type { WeddingData } from "@/types/wedding";

export const wedding: WeddingData = {
  couple: {
    pria: {
      namaPanggilan: "Raka",
      namaLengkap: "Muhammad Raka Pratama",
      gelar: "S.Kom.",
      anakKe: 2,
      namaAyah: "Bapak H. Ahmad Pratama",
      namaIbu: "Ibu Hj. Siti Aminah",
      instagram: "https://www.instagram.com/",
      foto: "/images/photo-placeholder.svg",
    },
    wanita: {
      namaPanggilan: "Alya",
      namaLengkap: "Alya Putri Ramadhani",
      gelar: "S.Pd.",
      anakKe: 1,
      namaAyah: "Bapak H. Yusuf Ramadhani",
      namaIbu: "Ibu Nurhayati",
      instagram: "https://www.instagram.com/",
      foto: "/images/photo-placeholder.svg",
    },
  },
  tanggalAcara: "2027-02-14T08:00:00+07:00",
  acara: [
    {
      judul: "Akad Nikah",
      hari: "Minggu",
      tanggal: "2027-02-14",
      jamMulai: "08:00",
      jamSelesai: "09:30",
      namaTempat: "Masjid Al-Ikhlas",
      alamat: "Jl. Diponegoro No. 18, Sidoarjo, Jawa Timur",
      linkMaps: "https://maps.google.com/?q=Masjid+Al-Ikhlas+Sidoarjo",
    },
    {
      judul: "Resepsi",
      hari: "Minggu",
      tanggal: "2027-02-14",
      jamMulai: "11:00",
      jamSelesai: "13:00",
      namaTempat: "Graha Mahameru",
      alamat: "Jl. Pahlawan No. 50, Sidoarjo, Jawa Timur",
      linkMaps: "https://maps.google.com/?q=Graha+Mahameru+Sidoarjo",
    },
  ],
  salam: {
    pembuka: "Assalamu’alaikum warahmatullahi wabarakatuh.",
    kutipan:
      "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu mendapat ketenangan hati dan dijadikan-Nya kasih sayang di antara kamu.",
    sumberKutipan: "QS. Ar-Rum: 21",
    kalimatUndangan:
      "Dengan memohon rahmat dan ridha Allah SWT, kami bermaksud menyelenggarakan pernikahan putra-putri kami. Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu.",
    penutup: "Wassalamu’alaikum warahmatullahi wabarakatuh.",
  },
  kisahCinta: [
    {
      tahun: "2021",
      judul: "Pertama Berkenalan",
      deskripsi:
        "Kami bertemu dalam sebuah kegiatan kampus. Percakapan sederhana saat itu menjadi awal dari cerita yang tidak pernah kami rencanakan.",
    },
    {
      tahun: "2023",
      judul: "Saling Mengenal",
      deskripsi:
        "Waktu memberi kesempatan bagi kami untuk mengenal nilai, kebiasaan, dan keluarga satu sama lain dengan lebih baik.",
    },
    {
      tahun: "2026",
      judul: "Menuju Hari Istimewa",
      deskripsi:
        "Dengan doa dan restu keluarga, kami memantapkan langkah untuk membangun kehidupan bersama.",
    },
  ],
  galeri: [
    {
      src: "/images/photo-placeholder.svg",
      alt: "Placeholder foto Raka dan Alya bersama",
    },
    {
      src: "/images/photo-placeholder.svg",
      alt: "Placeholder foto kebersamaan Raka dan Alya",
    },
    {
      src: "/images/photo-placeholder.svg",
      alt: "Placeholder foto momen spesial Raka dan Alya",
    },
  ],
  rekening: [
    {
      bank: "Bank Syariah Indonesia",
      nomor: "7123456789",
      atasNama: "Muhammad Raka Pratama",
    },
    {
      bank: "Bank Mandiri",
      nomor: "1350012345678",
      atasNama: "Alya Putri Ramadhani",
    },
  ],
  alamatKado: {
    namaPenerima: "Raka & Alya",
    alamat:
      "Perumahan Taman Harmoni Blok C-12, Kecamatan Sidoarjo, Kabupaten Sidoarjo, Jawa Timur 61215",
    catatan: "Mohon cantumkan nama pengirim pada paket.",
  },
  protokol: [
    {
      judul: "Busana",
      deskripsi:
        "Kami menyambut kehadiran keluarga dan sahabat dengan busana yang sopan dan nyaman.",
    },
    {
      judul: "Parkir",
      deskripsi:
        "Area parkir tersedia di halaman gedung. Ikuti arahan petugas saat tiba.",
    },
    {
      judul: "Batas Tamu",
      deskripsi:
        "Mohon konfirmasi jumlah kehadiran melalui formulir RSVP agar kami dapat menyiapkan tempat dengan baik.",
    },
  ],
  musik: {
    src: "/audio/wedding-song.mp3",
    judul: "Musik Pernikahan",
  },
  keluargaMengundang: [
    "Keluarga Besar H. Ahmad Pratama",
    "Keluarga Besar H. Yusuf Ramadhani",
  ],
  ucapanAwal: [
    {
      id: "ucapan-1",
      nama: "Dina & Keluarga",
      pesan: "Selamat menempuh hidup baru. Semoga menjadi keluarga yang sakinah, mawaddah, dan rahmah.",
      createdAt: "2026-11-20T09:00:00+07:00",
    },
    {
      id: "ucapan-2",
      nama: "Fajar",
      pesan: "Semoga semua persiapan dilancarkan dan hari bahagianya dipenuhi keberkahan. Aamiin.",
      createdAt: "2026-11-21T14:30:00+07:00",
    },
  ],
};
