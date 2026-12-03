export interface FamilyMember {
  nama: string;
}

export interface CoupleMember {
  namaPanggilan: string;
  namaLengkap: string;
  gelar: string;
  anakKe: number;
  namaAyah: string;
  namaIbu: string;
  instagram: string;
  foto: string;
}

export interface WeddingEvent {
  judul: string;
  hari: string;
  tanggal: string;
  jamMulai: string;
  jamSelesai: string;
  namaTempat: string;
  alamat: string;
  linkMaps: string;
}

export interface LoveStoryItem {
  tahun: string;
  judul: string;
  deskripsi: string;
}

export interface GalleryItem {
  src: string;
  alt: string;
}

export interface BankAccount {
  bank: string;
  nomor: string;
  atasNama: string;
}

export interface ProtocolItem {
  judul: string;
  deskripsi: string;
}

export interface GuestMessage {
  id: string;
  nama: string;
  pesan: string;
  createdAt: string;
}

export interface WeddingData {
  couple: {
    pria: CoupleMember;
    wanita: CoupleMember;
  };
  tanggalAcara: string;
  acara: WeddingEvent[];
  salam: {
    pembuka: string;
    kutipan: string;
    sumberKutipan: string;
    kalimatUndangan: string;
    penutup: string;
  };
  kisahCinta: LoveStoryItem[];
  galeri: GalleryItem[];
  rekening: BankAccount[];
  alamatKado: {
    namaPenerima: string;
    alamat: string;
    catatan?: string;
  };
  protokol: ProtocolItem[];
  musik: {
    src: string;
    judul: string;
  };
  keluargaMengundang: string[];
  ucapanAwal: GuestMessage[];
}

export interface RsvpSubmission {
  nama: string;
  kehadiran: "Hadir" | "Tidak Hadir" | "Masih Ragu";
  jumlahTamu: number;
}
