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
      instagram: "",
      foto: "/images/photo-placeholder.svg",
    },
    wanita: {
      namaPanggilan: "Alya",
      namaLengkap: "Alya Putri Ramadhani",
      gelar: "S.Pd.",
      anakKe: 1,
      namaAyah: "Bapak H. Yusuf Ramadhani",
      namaIbu: "Ibu Nurhayati",
      instagram: "",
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
      "Atas rahmat dan ridha Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk hadir serta menyampaikan doa restu pada pernikahan putra-putri kami.",
    penutup: "Wassalamu’alaikum warahmatullahi wabarakatuh.",
  },
  kisahCinta: [
    {
      tahun: "2021",
      judul: "Pertama Berkenalan",
      deskripsi:
        "Kami berkenalan dalam sebuah kegiatan kampus. Percakapan sederhana itu menjadi awal dari perjalanan untuk saling mengenal.",
    },
    {
      tahun: "2023",
      judul: "Saling Mengenal",
      deskripsi:
        "Seiring waktu, kami belajar memahami kebiasaan, nilai, dan keluarga satu sama lain.",
    },
    {
      tahun: "2026",
      judul: "Memantapkan Niat",
      deskripsi:
        "Dengan dukungan keluarga, kami memantapkan niat untuk membangun kehidupan bersama.",
    },
  ],
  // Section opsional tidak ditampilkan sampai foto asli ditambahkan.
  galeri: [],
  // Data rekening dan alamat hadiah sengaja kosong agar nomor contoh tidak disalahgunakan.
  rekening: [],
  protokol: [
    {
      judul: "Parkir",
      deskripsi:
        "Area parkir tersedia di lokasi acara. Silakan ikuti arahan petugas saat tiba.",
    },
  ],
  musik: {
    src: "",
    judul: "",
  },
  keluargaMengundang: [
    "Keluarga Besar H. Ahmad Pratama",
    "Keluarga Besar H. Yusuf Ramadhani",
  ],
  // Ucapan contoh dihilangkan agar pengunjung tidak melihat pesan fiktif.
  ucapanAwal: [],
};
