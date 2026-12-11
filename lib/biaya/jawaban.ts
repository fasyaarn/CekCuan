/**
 * Jawaban wizard biaya tersembunyi (F4).
 *
 * Wizard menyimpan isian sebagai Jawaban (angka boleh null = kolom kosong),
 * lalu diubah jadi BiayaTetap[] dari lib/types.ts untuk dihitung lib/pricing
 * dan disimpan di Supabase. File ini dipakai di browser dan di server.
 */
import type { BiayaTetap } from "../types";

type Angka = number | null;

export interface JawabanAlat {
  nama: string;
  hargaAlat: Angka;
  umurBulan: Angka;
}

export interface JawabanLainnya {
  nama: string;
  biayaPerBulan: Angka;
}

export interface Jawaban {
  /** Dipakai untuk tenaga. */
  porsiPerHari: Angka;
  /** Dipakai untuk listrik, alat, dan lainnya. */
  porsiPerBulan: Angka;
  gas: { hargaTabung: Angka; porsiPerTabung: Angka };
  listrik: { biayaPerBulan: Angka };
  tenaga: { jamPerHari: Angka; upahPerJam: Angka };
  alat: JawabanAlat[];
  lainnya: JawabanLainnya[];
}

export const LANGKAH = ["jualan", "gas", "listrik", "tenaga", "alat", "lainnya", "ringkasan"] as const;
export type Langkah = (typeof LANGKAH)[number];

/** key = nama kolom, mis. "gas.hargaTabung" atau "alat.0.nama". */
export type Galat = Record<string, string>;

export const ALAT_KOSONG: JawabanAlat = { nama: "", hargaAlat: null, umurBulan: null };
export const LAINNYA_KOSONG: JawabanLainnya = { nama: "", biayaPerBulan: null };

export const JAWABAN_KOSONG: Jawaban = {
  porsiPerHari: null,
  porsiPerBulan: null,
  gas: { hargaTabung: null, porsiPerTabung: null },
  listrik: { biayaPerBulan: null },
  tenaga: { jamPerHari: null, upahPerJam: null },
  alat: [ALAT_KOSONG],
  lainnya: [LAINNYA_KOSONG],
};

/**
 * Contoh warung ayam geprek: totalnya Rp2.000 per porsi,
 * sama dengan dokumen rencana dan test lib/pricing.
 */
export const JAWABAN_CONTOH: Jawaban = {
  porsiPerHari: 80,
  porsiPerBulan: 2400,
  gas: { hargaTabung: 25_000, porsiPerTabung: 50 }, //                 Rp500
  listrik: { biayaPerBulan: 120_000 }, //                               Rp50
  tenaga: { jamPerHari: 4, upahPerJam: 25_000 }, //                     Rp1.250
  alat: [{ nama: "Wajan, kompor & etalase", hargaAlat: 1_440_000, umurBulan: 6 }], // Rp100
  lainnya: [{ nama: "Air & sabun", biayaPerBulan: 240_000 }], //        Rp100
};

const terisi = (n: Angka) => n !== null;
const alatTerisi = (a: JawabanAlat) => a.nama.trim() !== "" || terisi(a.hargaAlat) || terisi(a.umurBulan);
const lainnyaTerisi = (l: JawabanLainnya) => l.nama.trim() !== "" || terisi(l.biayaPerBulan);

export function pakaiGas(j: Jawaban) {
  return terisi(j.gas.hargaTabung) || terisi(j.gas.porsiPerTabung);
}
export function pakaiListrik(j: Jawaban) {
  return terisi(j.listrik.biayaPerBulan);
}
export function pakaiTenaga(j: Jawaban) {
  return terisi(j.tenaga.jamPerHari) || terisi(j.tenaga.upahPerJam);
}

/** Kosong → pesanKosong, 0 atau kurang → pesanNol. Sesuai aturan pesan galat: bilang cara memperbaikinya. */
function wajibLebihDariNol(galat: Galat, key: string, nilai: Angka, pesanKosong: string, pesanNol: string) {
  if (nilai === null) galat[key] = pesanKosong;
  else if (!Number.isFinite(nilai) || nilai <= 0) galat[key] = pesanNol;
  else if (!Number.isInteger(nilai)) galat[key] = "Tulis angka bulat tanpa koma.";
}

/** Cek isian satu langkah. Objek kosong = boleh lanjut. */
export function periksaLangkah(langkah: Langkah, j: Jawaban): Galat {
  const g: Galat = {};
  switch (langkah) {
    case "jualan":
      wajibLebihDariNol(g, "porsiPerHari", j.porsiPerHari,
        "Isi berapa porsi yang laku sehari. Kira-kira saja.",
        "Porsi sehari harus lebih dari 0.");
      wajibLebihDariNol(g, "porsiPerBulan", j.porsiPerBulan,
        "Isi berapa porsi yang laku sebulan. Kira-kira saja.",
        "Porsi sebulan harus lebih dari 0.");
      if (!g.porsiPerHari && !g.porsiPerBulan && j.porsiPerBulan! < j.porsiPerHari!) {
        g.porsiPerBulan = "Porsi sebulan tidak bisa lebih sedikit dari porsi sehari. Cek lagi angkanya.";
      }
      break;
    case "gas":
      if (!pakaiGas(j)) {
        g["gas.hargaTabung"] = "Isi harga satu tabung, atau pilih \"Tidak pakai gas\".";
        break;
      }
      wajibLebihDariNol(g, "gas.hargaTabung", j.gas.hargaTabung,
        "Isi harga satu tabung gas.", "Harga tabung harus lebih dari Rp0.");
      wajibLebihDariNol(g, "gas.porsiPerTabung", j.gas.porsiPerTabung,
        "Isi satu tabung habis untuk berapa porsi.", "Porsi per tabung harus lebih dari 0.");
      break;
    case "listrik":
      if (!pakaiListrik(j)) {
        g["listrik.biayaPerBulan"] = "Isi bagian tagihan listrik untuk usaha, atau pilih \"Tidak ada\".";
        break;
      }
      wajibLebihDariNol(g, "listrik.biayaPerBulan", j.listrik.biayaPerBulan,
        "Isi bagian tagihan listrik untuk usaha.", "Tagihan listrik harus lebih dari Rp0.");
      break;
    case "tenaga":
      if (!pakaiTenaga(j)) {
        g["tenaga.jamPerHari"] = "Isi berapa jam kamu kerja sehari, atau pilih \"Lewati\".";
        break;
      }
      wajibLebihDariNol(g, "tenaga.jamPerHari", j.tenaga.jamPerHari,
        "Isi berapa jam kamu kerja sehari.", "Jam kerja harus lebih dari 0.");
      if (!g["tenaga.jamPerHari"] && j.tenaga.jamPerHari! > 24) {
        g["tenaga.jamPerHari"] = "Sehari hanya 24 jam. Cek lagi angkanya.";
      }
      wajibLebihDariNol(g, "tenaga.upahPerJam", j.tenaga.upahPerJam,
        "Isi waktu kamu mau dihargai berapa per jam.", "Upah per jam harus lebih dari Rp0.");
      break;
    case "alat":
      j.alat.forEach((a, i) => {
        if (!alatTerisi(a)) return; // baris kosong diabaikan
        if (a.nama.trim() === "") g[`alat.${i}.nama`] = "Tulis nama alatnya, mis. wajan.";
        wajibLebihDariNol(g, `alat.${i}.hargaAlat`, a.hargaAlat,
          "Isi harga belinya.", "Harga alat harus lebih dari Rp0.");
        wajibLebihDariNol(g, `alat.${i}.umurBulan`, a.umurBulan,
          "Isi kira-kira awet berapa bulan.", "Umur alat minimal 1 bulan.");
      });
      break;
    case "lainnya":
      j.lainnya.forEach((l, i) => {
        if (!lainnyaTerisi(l)) return;
        if (l.nama.trim() === "") g[`lainnya.${i}.nama`] = "Tulis nama biayanya, mis. sewa tempat.";
        wajibLebihDariNol(g, `lainnya.${i}.biayaPerBulan`, l.biayaPerBulan,
          "Isi biayanya sebulan.", "Biaya sebulan harus lebih dari Rp0.");
      });
      break;
    case "ringkasan":
      break;
  }
  return g;
}

/** Cek semua langkah. Gas, listrik, dan tenaga yang dikosongkan dianggap tidak dipakai. */
export function periksaSemua(j: Jawaban): Galat {
  const g: Galat = { ...periksaLangkah("jualan", j) };
  if (pakaiGas(j)) Object.assign(g, periksaLangkah("gas", j));
  if (pakaiListrik(j)) Object.assign(g, periksaLangkah("listrik", j));
  if (pakaiTenaga(j)) Object.assign(g, periksaLangkah("tenaga", j));
  Object.assign(g, periksaLangkah("alat", j), periksaLangkah("lainnya", j));
  return g;
}

/**
 * Isian yang sudah lengkap, dalam bentuk BiayaTetap. Yang belum lengkap dilewati,
 * jadi aman dipakai untuk pratinjau angka saat user masih mengetik.
 */
export function keBiayaTetap(j: Jawaban): BiayaTetap[] {
  const hasil: BiayaTetap[] = [];
  const positif = (n: Angka): n is number => n !== null && n > 0;
  const { porsiPerHari, porsiPerBulan } = j;

  if (positif(j.gas.hargaTabung) && positif(j.gas.porsiPerTabung)) {
    hasil.push({ id: "gas", jenis: "gas", hargaTabung: j.gas.hargaTabung, porsiPerTabung: j.gas.porsiPerTabung });
  }
  if (positif(j.listrik.biayaPerBulan) && positif(porsiPerBulan)) {
    hasil.push({ id: "listrik", jenis: "listrik", biayaPerBulan: j.listrik.biayaPerBulan, porsiPerBulan });
  }
  if (positif(j.tenaga.jamPerHari) && positif(j.tenaga.upahPerJam) && positif(porsiPerHari)) {
    hasil.push({
      id: "tenaga",
      jenis: "tenaga",
      jamPerHari: j.tenaga.jamPerHari,
      upahPerJam: j.tenaga.upahPerJam,
      porsiPerHari,
    });
  }
  j.alat.forEach((a, i) => {
    if (a.nama.trim() && positif(a.hargaAlat) && positif(a.umurBulan) && positif(porsiPerBulan)) {
      hasil.push({
        id: `alat-${i}`,
        jenis: "alat",
        nama: a.nama.trim(),
        hargaAlat: a.hargaAlat,
        umurBulan: a.umurBulan,
        porsiPerBulan,
      });
    }
  });
  j.lainnya.forEach((l, i) => {
    if (l.nama.trim() && positif(l.biayaPerBulan) && positif(porsiPerBulan)) {
      hasil.push({
        id: `lainnya-${i}`,
        jenis: "lainnya",
        nama: l.nama.trim(),
        biayaPerBulan: l.biayaPerBulan,
        porsiPerBulan,
      });
    }
  });
  return hasil;
}

/** Kebalikan keBiayaTetap: data tersimpan dibuka lagi di wizard. */
export function dariBiayaTetap(daftar: BiayaTetap[]): Jawaban {
  if (daftar.length === 0) return JAWABAN_KOSONG;
  const j: Jawaban = { ...JAWABAN_KOSONG, alat: [], lainnya: [] };
  for (const b of daftar) {
    switch (b.jenis) {
      case "gas":
        j.gas = { hargaTabung: b.hargaTabung, porsiPerTabung: b.porsiPerTabung };
        break;
      case "listrik":
        j.listrik = { biayaPerBulan: b.biayaPerBulan };
        j.porsiPerBulan ??= b.porsiPerBulan;
        break;
      case "tenaga":
        j.tenaga = { jamPerHari: b.jamPerHari, upahPerJam: b.upahPerJam };
        j.porsiPerHari = b.porsiPerHari;
        break;
      case "alat":
        j.alat.push({ nama: b.nama, hargaAlat: b.hargaAlat, umurBulan: b.umurBulan });
        j.porsiPerBulan ??= b.porsiPerBulan;
        break;
      case "lainnya":
        j.lainnya.push({ nama: b.nama, biayaPerBulan: b.biayaPerBulan });
        j.porsiPerBulan ??= b.porsiPerBulan;
        break;
    }
  }
  if (j.alat.length === 0) j.alat = [ALAT_KOSONG];
  if (j.lainnya.length === 0) j.lainnya = [LAINNYA_KOSONG];
  return j;
}

/** Baris tabel biaya_tetap → BiayaTetap. Baris yang rusak dilewati. */
export function dariBaris(baris: { id: string; jenis: string; rincian: unknown }[]): BiayaTetap[] {
  const hasil: BiayaTetap[] = [];
  for (const b of baris) {
    if (typeof b.rincian !== "object" || b.rincian === null) continue;
    const kandidat = { ...(b.rincian as Record<string, unknown>), id: b.id, jenis: b.jenis } as BiayaTetap;
    if (bentukBenar(kandidat)) hasil.push(kandidat);
  }
  return hasil;
}

function bentukBenar(b: BiayaTetap): boolean {
  const n = (x: unknown) => typeof x === "number" && Number.isFinite(x);
  const s = (x: unknown) => typeof x === "string";
  switch (b.jenis) {
    case "gas":
      return n(b.hargaTabung) && n(b.porsiPerTabung);
    case "listrik":
      return n(b.biayaPerBulan) && n(b.porsiPerBulan);
    case "tenaga":
      return n(b.jamPerHari) && n(b.upahPerJam) && n(b.porsiPerHari);
    case "alat":
      return s(b.nama) && n(b.hargaAlat) && n(b.umurBulan) && n(b.porsiPerBulan);
    case "lainnya":
      return s(b.nama) && n(b.biayaPerBulan) && n(b.porsiPerBulan);
    default:
      return false;
  }
}

/** BiayaTetap → isi kolom rincian (tanpa id dan jenis, karena itu kolom sendiri). */
export function keRincian(b: BiayaTetap): Record<string, string | number> {
  return Object.fromEntries(Object.entries(b).filter(([k]) => k !== "id" && k !== "jenis"));
}

/** Label untuk ringkasan. */
export function labelBiaya(b: BiayaTetap): string {
  switch (b.jenis) {
    case "gas":
      return "Gas";
    case "listrik":
      return "Listrik";
    case "tenaga":
      return "Tenaga kamu";
    case "alat":
    case "lainnya":
      return b.nama;
  }
}
