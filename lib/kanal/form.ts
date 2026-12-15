/**
 * Isian halaman profil kanal (F5). Dipakai di browser dan di server.
 *
 * Kanal di database dirujuk harga_terpasang dan item_jualan (on delete cascade),
 * jadi kanal yang sudah ada disimpan dengan id-nya, bukan dihapus lalu dibuat ulang.
 */
import { KANAL_CONTOH } from "../demo/geprek";
import type { Kanal } from "../types";

type Angka = number | null;

export interface IsianKanal {
  /** uuid dari database, atau "baru-…" untuk kanal yang belum disimpan. */
  id: string;
  nama: string;
  komisiPersen: Angka;
  pajakPersen: Angka;
  biayaTetapPerTransaksi: Angka;
  kemasan: Angka;
}

export interface IsianProfil {
  /** Untung yang diinginkan per porsi (kolom usaha.target_untung_per_porsi). */
  targetUntung: Angka;
  kanal: IsianKanal[];
}

/** key = nama kolom, mis. "targetUntung" atau "kanal.0.komisiPersen". */
export type Galat = Record<string, string>;

export const MAKS_KANAL = 10;
export const MAKS_NAMA = 50;

export function idBaru(): string {
  return `baru-${Math.random().toString(36).slice(2, 10)}`;
}

export function kanalKosong(): IsianKanal {
  return { id: idBaru(), nama: "", komisiPersen: 0, pajakPersen: 0, biayaTetapPerTransaksi: 0, kemasan: 0 };
}

/** Akun yang belum punya kanal mulai dari contoh ini. Belum tersimpan sampai user menekan Simpan. */
export function profilContoh(targetUntung: number | null): IsianProfil {
  return {
    targetUntung,
    kanal: KANAL_CONTOH.map((k) => ({ ...k, id: `baru-${k.id}` })),
  };
}

export function dariKanal(daftar: Kanal[], targetUntung: number): IsianProfil {
  return { targetUntung, kanal: daftar.map((k) => ({ ...k })) };
}

function rupiahBulat(g: Galat, key: string, nilai: Angka, pesanKosong: string) {
  if (nilai === null) g[key] = pesanKosong;
  else if (!Number.isFinite(nilai) || nilai < 0) g[key] = "Tidak boleh minus. Tulis 0 kalau tidak ada.";
  else if (!Number.isInteger(nilai)) g[key] = "Tulis rupiah bulat tanpa koma.";
}

function persen(g: Galat, key: string, nilai: Angka, pesanKosong: string) {
  if (nilai === null) g[key] = pesanKosong;
  else if (!Number.isFinite(nilai) || nilai < 0) g[key] = "Tidak boleh minus. Tulis 0 kalau tidak ada.";
  else if (nilai >= 100) g[key] = "Harus di bawah 100%.";
  else if (Math.abs(Math.round(nilai * 100) - nilai * 100) > 1e-6) g[key] = "Maksimal 2 angka di belakang koma.";
}

/** Cek seluruh isian. Objek kosong = boleh disimpan. */
export function periksaProfil(p: IsianProfil): Galat {
  const g: Galat = {};
  rupiahBulat(g, "targetUntung", p.targetUntung, "Isi untung yang kamu mau per porsi. Tulis 0 kalau belum tahu.");

  if (p.kanal.length === 0) g.kanal = "Tambah minimal satu kanal tempat kamu jualan.";
  if (p.kanal.length > MAKS_KANAL) g.kanal = `Maksimal ${MAKS_KANAL} kanal. Hapus yang jarang dipakai.`;

  const namaDipakai = new Set<string>();
  p.kanal.forEach((k, i) => {
    const nama = k.nama.trim();
    if (nama === "") g[`kanal.${i}.nama`] = "Tulis nama kanal, mis. \"Ojol\" atau \"Titip warung\".";
    else if (nama.length > MAKS_NAMA) g[`kanal.${i}.nama`] = `Nama maksimal ${MAKS_NAMA} huruf.`;
    else if (namaDipakai.has(nama.toLowerCase())) {
      g[`kanal.${i}.nama`] = "Nama ini sudah dipakai kanal lain. Pakai nama yang beda, mis. \"Ojol 2\".";
    }
    namaDipakai.add(nama.toLowerCase());

    persen(g, `kanal.${i}.komisiPersen`, k.komisiPersen, "Isi komisi. Tulis 0 kalau tidak ada.");
    persen(g, `kanal.${i}.pajakPersen`, k.pajakPersen, "Isi pajak atau biaya layanan. Tulis 0 kalau tidak ada.");
    rupiahBulat(g, `kanal.${i}.biayaTetapPerTransaksi`, k.biayaTetapPerTransaksi,
      "Isi biaya per pesanan. Tulis 0 kalau tidak ada.");
    rupiahBulat(g, `kanal.${i}.kemasan`, k.kemasan, "Isi biaya kemasan. Tulis 0 kalau tidak pakai.");

    if (
      !g[`kanal.${i}.komisiPersen`] &&
      !g[`kanal.${i}.pajakPersen`] &&
      Math.round(k.komisiPersen! * 100) + Math.round(k.pajakPersen! * 100) >= 10_000
    ) {
      g[`kanal.${i}.komisiPersen`] =
        "Komisi + pajak harus di bawah 100%. Kalau 100%, kamu tidak menerima uang sama sekali.";
    }
  });
  return g;
}

/** Isian yang sudah lolos periksaProfil → Kanal. */
export function keKanal(k: IsianKanal): Kanal {
  return {
    id: k.id,
    nama: k.nama.trim(),
    komisiPersen: k.komisiPersen ?? 0,
    pajakPersen: k.pajakPersen ?? 0,
    biayaTetapPerTransaksi: k.biayaTetapPerTransaksi ?? 0,
    kemasan: k.kemasan ?? 0,
  };
}

/** Baris tabel kanal → Kanal. */
export function dariBarisKanal(b: {
  id: string;
  nama: string;
  komisi_persen: number;
  pajak_persen: number;
  biaya_tetap_per_transaksi: number;
  kemasan: number;
}): Kanal {
  return {
    id: b.id,
    nama: b.nama,
    komisiPersen: Number(b.komisi_persen),
    pajakPersen: Number(b.pajak_persen),
    biayaTetapPerTransaksi: b.biaya_tetap_per_transaksi,
    kemasan: b.kemasan,
  };
}

/** Kanal → kolom tabel kanal (tanpa id dan usaha_id). */
export function keBarisKanal(k: Kanal) {
  return {
    nama: k.nama,
    komisi_persen: k.komisiPersen,
    pajak_persen: k.pajakPersen,
    biaya_tetap_per_transaksi: k.biayaTetapPerTransaksi,
    kemasan: k.kemasan,
  };
}

/**
 * Bagi isian jadi tiga kelompok untuk disimpan.
 * idTersimpan = id kanal milik usaha ini di database (dibaca server, bukan dari browser),
 * jadi id palsu dari browser hanya akan dianggap kanal baru.
 */
export function rencanaSimpan(kanal: Kanal[], idTersimpan: string[]) {
  const lama = new Set(idTersimpan);
  const ubah = kanal.filter((k) => lama.has(k.id));
  const tambah = kanal.filter((k) => !lama.has(k.id));
  const dipertahankan = new Set(ubah.map((k) => k.id));
  const hapus = idTersimpan.filter((id) => !dipertahankan.has(id));
  return { ubah, tambah, hapus };
}
