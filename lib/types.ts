/**
 * Kontrak data bersama Harga Aman.
 *
 * Semua fitur (dan semua prompt ke AI) merujuk ke tipe di file ini.
 * Kalau mau mengubah bentuk data, ubah di sini dulu dan minta review partner.
 *
 * Aturan angka:
 * - Semua uang dalam RUPIAH BULAT (integer). Rp12.000 ditulis 12000.
 * - Persen ditulis apa adanya: komisi 20% ditulis 20, 12,5% ditulis 12.5.
 */

/** Rupiah bulat, tanpa desimal. */
export type Rupiah = number;

/** Persen 0–100. 20 artinya 20%. */
export type Persen = number;

export type Satuan = "gram" | "ml" | "pcs";

/** Bahan baku yang dibeli, mis. "Ayam 1 kg Rp35.000". */
export interface Bahan {
  id: string;
  nama: string;
  satuan: Satuan;
  /** Harga sekali beli, mis. 35000. */
  hargaBeli: Rupiah;
  /** Isi sekali beli dalam satuan di atas, mis. 1000 (gram). */
  isiBeli: number;
}

/** Satu baris resep: bahan apa dan berapa banyak untuk SATU porsi. */
export interface ItemResep {
  bahanId: string;
  /** Takaran per porsi dalam satuan bahan, mis. 150 (gram). */
  takaran: number;
}

export interface Menu {
  id: string;
  nama: string;
  resep: ItemResep[];
  /** Harga yang sekarang dipasang per kanal (opsional), key = Kanal.id. */
  hargaTerpasang?: Record<string, Rupiah>;
}

/**
 * Biaya tersembunyi dari wizard, ditulis dengan bahasa sehari-hari.
 * Tiap jenis punya pertanyaan sendiri, lalu diubah jadi biaya per porsi.
 */
export type BiayaTetap =
  | {
      id: string;
      jenis: "gas";
      /** "Satu tabung gas harganya berapa?" */
      hargaTabung: Rupiah;
      /** "Satu tabung habis untuk berapa porsi?" */
      porsiPerTabung: number;
    }
  | {
      id: string;
      jenis: "listrik";
      /** Bagian tagihan listrik sebulan yang dipakai untuk usaha. */
      biayaPerBulan: Rupiah;
      porsiPerBulan: number;
    }
  | {
      id: string;
      jenis: "tenaga";
      /** "Masak berapa jam sehari?" */
      jamPerHari: number;
      /** "Waktu kamu mau dihargai berapa per jam?" */
      upahPerJam: Rupiah;
      porsiPerHari: number;
    }
  | {
      id: string;
      jenis: "alat";
      nama: string;
      /** "Wajan dibeli berapa?" */
      hargaAlat: Rupiah;
      /** "Awet berapa bulan?" */
      umurBulan: number;
      porsiPerBulan: number;
    }
  | {
      id: string;
      jenis: "lainnya";
      nama: string;
      biayaPerBulan: Rupiah;
      porsiPerBulan: number;
    };

/** Kanal jualan beserta potongannya. Semua nilai bisa diedit user. */
export interface Kanal {
  id: string;
  /** Nama bebas, mis. "Offline", "WA", "Ojol A". */
  nama: string;
  /** Komisi platform dari harga jual. */
  komisiPersen: Persen;
  /** Biaya tetap per produk/transaksi yang dipotong platform. */
  biayaTetapPerTransaksi: Rupiah;
  /** Pajak/biaya layanan lain yang dihitung dari harga jual. */
  pajakPersen: Persen;
  /** Box, sendok, plastik khusus kanal ini. */
  kemasan: Rupiah;
}

/** Profil usaha. */
export interface Usaha {
  nama: string;
  /** Dipakai untuk URL etalase: /toko/[slug]. */
  slug: string;
  /** Format internasional tanpa +, mis. "6281234567890". */
  nomorWa: string;
  /** Untung yang diinginkan per porsi. */
  targetUntungPerPorsi: Rupiah;
}

/** Rekap jualan satu hari (bukan per transaksi; ini bukan kasir). */
export interface CatatanJualan {
  id: string;
  /** Format YYYY-MM-DD. */
  tanggal: string;
  items: { menuId: string; kanalId: string; jumlah: number }[];
}

export type StatusHarga = "hijau" | "kuning" | "merah";
