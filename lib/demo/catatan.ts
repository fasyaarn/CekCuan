/**
 * Catat jualan (F8), dipakai mode demo dan akun: rekap jualan harian per menu × kanal, lalu untung riil hari itu.
 * Bukan kasir: satu catatan per tanggal, isinya jumlah porsi, tanpa transaksi atau pembayaran.
 * Untung per porsi diambil dari ringkasUsaha (lib/pricing); di sini hanya dikali jumlah dan dijumlah.
 */
import { cekKesehatanHarga, type RincianUntung } from "../pricing";
import type { CatatanJualan, Kanal, Rupiah, StatusHarga } from "../types";
import type { DataDemo } from "./contoh";
import { ringkasUsaha, type DataRingkasan, type RingkasanUsaha } from "./ringkasan";
import { idBaru } from "./ubah";

export type ItemCatatan = CatatanJualan["items"][number];

/** Yang dibutuhkan layar catat jualan. DataDemo memenuhinya, begitu juga data akun dari Supabase. */
export interface DataCatat extends DataRingkasan {
  catatan: CatatanJualan[];
}

/** Batas wajar porsi per menu per kanal dalam sehari, supaya salah ketik tidak ikut tersimpan. */
export const MAKS_PORSI = 10_000;

/** Galat isian sebelum disimpan, atau null kalau sudah benar. `hari` = tanggal terakhir yang boleh dicatat. */
export function periksaCatatan(tanggal: string, items: ItemCatatan[], hari: string): string | null {
  const d = new Date(`${tanggal}T00:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(tanggal) || Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== tanggal) {
    return "Pilih tanggal jualannya dulu.";
  }
  if (tanggal > hari) return "Tanggalnya belum lewat. Pilih hari ini atau sebelumnya.";
  if (items.some((i) => i.jumlah > MAKS_PORSI)) return "Ada jumlah porsi di atas 10.000. Cek lagi angkanya.";
  return null;
}

export interface UntungKanal {
  kanal: Kanal;
  porsi: number;
  /** Uang dari pembeli (harga jual × porsi), sebelum potongan. */
  penjualan: Rupiah;
  untung: Rupiah;
}

export interface UntungMenu {
  id: string;
  nama: string;
  porsi: number;
  untung: Rupiah;
}

export interface SaranHarga {
  menuNama: string;
  kanalNama: string;
  porsi: number;
  hargaSekarang: Rupiah;
  hargaMinimal: Rupiah;
  /** Untung total hari itu di harga sekarang. */
  untungSekarang: Rupiah;
  /** Untung total kalau porsi yang sama dijual di harga minimal. */
  untungDiHargaMinimal: Rupiah;
}

export interface UntungRiil {
  porsi: number;
  penjualan: Rupiah;
  untung: Rupiah;
  /** Hanya kanal yang ada jualannya. */
  perKanal: UntungKanal[];
  /** Hanya menu yang ada jualannya, paling menghasilkan dulu. */
  perMenu: UntungMenu[];
  /** Ke mana uang dari pembeli pergi, jumlah dari semua porsi. */
  rincian: RincianUntung;
  /** Menu × kanal yang terjual di bawah target untung, paling besar selisihnya dulu. */
  saran: SaranHarga[];
  /** Terjual tapi harganya belum dipasang atau modalnya belum bisa dihitung: tidak ikut dijumlah. */
  belumDihitung: { menuNama: string; kanalNama: string; porsi: number }[];
}

/** Tanggal hari ini (zona waktu perangkat) dalam format YYYY-MM-DD. */
export function hariIni(sekarang = new Date()): string {
  const y = sekarang.getFullYear();
  const m = String(sekarang.getMonth() + 1).padStart(2, "0");
  const d = String(sekarang.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** "Jumat, 11 Desember 2026". */
export function formatTanggal(tanggal: string): string {
  const [y, m, d] = tanggal.split("-").map(Number);
  return new Intl.DateTimeFormat("id-ID", { dateStyle: "full", timeZone: "UTC" }).format(
    new Date(Date.UTC(y, m - 1, d)),
  );
}

export function catatanPada(data: Pick<DataCatat, "catatan">, tanggal: string): CatatanJualan | undefined {
  return data.catatan.find((c) => c.tanggal === tanggal);
}

/**
 * Ganti catatan satu tanggal. Jumlah 0 dibuang; kalau semuanya 0, catatan tanggal itu dihapus.
 * Catatan diurutkan dari tanggal terbaru.
 */
export function simpanCatatanHari(data: DataDemo, tanggal: string, items: ItemCatatan[]): DataDemo {
  const isi = items
    .filter((i) => Number.isInteger(i.jumlah) && i.jumlah > 0)
    .map((i) => ({ menuId: i.menuId, kanalId: i.kanalId, jumlah: i.jumlah }));
  const lama = catatanPada(data, tanggal);
  const lainnya = data.catatan.filter((c) => c.tanggal !== tanggal);
  const catatan = isi.length > 0 ? [...lainnya, { id: lama?.id ?? idBaru(), tanggal, items: isi }] : lainnya;
  return { ...data, catatan: catatan.sort((a, b) => b.tanggal.localeCompare(a.tanggal)) };
}

export function hitungUntungRiil(data: DataRingkasan, items: ItemCatatan[]): UntungRiil {
  const ringkasan = new Map(ringkasUsaha(data).menu.map((m) => [m.id, m]));
  const target = data.usaha.targetUntungPerPorsi;
  const perKanal = new Map<string, UntungKanal>();
  const perMenu = new Map<string, UntungMenu>();
  const saran = new Map<string, SaranHarga>();
  const belumDihitung = new Map<string, { menuNama: string; kanalNama: string; porsi: number }>();
  const rincian: RincianUntung = {
    hargaJual: 0, komisi: 0, pajak: 0, biayaTetap: 0, diterima: 0, kemasan: 0, hpp: 0, untung: 0,
  };
  const hasil: UntungRiil = {
    porsi: 0, penjualan: 0, untung: 0, perKanal: [], perMenu: [], rincian, saran: [], belumDihitung: [],
  };

  for (const item of items) {
    const menu = ringkasan.get(item.menuId);
    const kanal = data.kanal.find((k) => k.id === item.kanalId);
    if (!menu || !kanal || !(item.jumlah > 0)) continue;
    const kunci = `${item.menuId}|${item.kanalId}`;
    hasil.porsi += item.jumlah;

    const baris = menu.lengkap ? menu.kanal.find((b) => b.kanal.id === kanal.id) : undefined;
    const terpasang = baris?.terpasang;
    if (!menu.lengkap || !baris || !terpasang) {
      const b = belumDihitung.get(kunci) ?? { menuNama: menu.nama, kanalNama: kanal.nama, porsi: 0 };
      b.porsi += item.jumlah;
      belumDihitung.set(kunci, b);
      continue;
    }

    const penjualan = terpasang.harga * item.jumlah;
    const untung = terpasang.untung * item.jumlah;
    hasil.penjualan += penjualan;
    hasil.untung += untung;
    for (const bagian of Object.keys(rincian) as (keyof RincianUntung)[]) {
      rincian[bagian] += terpasang.rincian[bagian] * item.jumlah;
    }

    const k = perKanal.get(kanal.id) ?? { kanal, porsi: 0, penjualan: 0, untung: 0 };
    k.porsi += item.jumlah;
    k.penjualan += penjualan;
    k.untung += untung;
    perKanal.set(kanal.id, k);

    const m = perMenu.get(menu.id) ?? { id: menu.id, nama: menu.nama, porsi: 0, untung: 0 };
    m.porsi += item.jumlah;
    m.untung += untung;
    perMenu.set(menu.id, m);

    if (terpasang.status !== "hijau" && baris.hargaMinimal > terpasang.harga) {
      const s = saran.get(kunci) ?? {
        menuNama: menu.nama,
        kanalNama: kanal.nama,
        porsi: 0,
        hargaSekarang: terpasang.harga,
        hargaMinimal: baris.hargaMinimal,
        untungSekarang: 0,
        untungDiHargaMinimal: 0,
      };
      s.porsi += item.jumlah;
      s.untungSekarang += untung;
      s.untungDiHargaMinimal += cekKesehatanHarga(baris.hargaMinimal, menu.hpp, kanal, target).untung * item.jumlah;
      saran.set(kunci, s);
    }
  }

  // Urutan kanal mengikuti daftar kanal usaha, supaya tidak lompat-lompat saat angka diubah.
  hasil.perKanal = data.kanal.flatMap((k) => perKanal.get(k.id) ?? []);
  hasil.perMenu = [...perMenu.values()].sort((a, b) => b.untung - a.untung);
  hasil.saran = [...saran.values()].sort(
    (a, b) => b.untungDiHargaMinimal - b.untungSekarang - (a.untungDiHargaMinimal - a.untungSekarang),
  );
  hasil.belumDihitung = [...belumDihitung.values()];
  return hasil;
}

/** Riwayat catatan untuk daftar "catatan sebelumnya", terbaru dulu. */
export function riwayatCatatan(data: DataCatat): { tanggal: string; porsi: number; untung: Rupiah }[] {
  return [...data.catatan]
    .sort((a, b) => b.tanggal.localeCompare(a.tanggal))
    .map((c) => {
      const u = hitungUntungRiil(data, c.items);
      return { tanggal: c.tanggal, porsi: u.porsi, untung: u.untung };
    });
}

/** Tanggal `n` hari sebelum `tanggal`, format YYYY-MM-DD. */
export function mundurHari(tanggal: string, n: number): string {
  const d = new Date(`${tanggal}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - n);
  return d.toISOString().slice(0, 10);
}

/**
 * Rentang rekapan beranda: `batang` batang grafik, masing-masing `hari` hari.
 * Tiga bulan = tiga blok 30 hari, bukan bulan kalender, supaya semua batang sama panjang.
 */
export const PERIODE = {
  "7hari": { batang: 7, hari: 1, pilihan: "Per hari", sebut: "7 hari", judul: "Untung tiap hari" },
  "4minggu": { batang: 4, hari: 7, pilihan: "Per minggu", sebut: "4 minggu", judul: "Untung tiap minggu" },
  "3bulan": { batang: 3, hari: 30, pilihan: "Per bulan", sebut: "3 bulan", judul: "Untung tiap bulan" },
} as const;

export type Periode = keyof typeof PERIODE;

/** Satu batang grafik: satu hari, satu minggu, atau 30 hari, sesuai periodenya. */
export interface BatangUntung {
  awal: string;
  /** Sama dengan `awal` kalau batangnya satu hari. */
  akhir: string;
  /** 0 = belum ada catatan; beda dengan untung Rp0. */
  hariTercatat: number;
  porsi: number;
  untung: Rupiah;
}

export interface RingkasanPeriode {
  /** Yang paling lama dulu; batang terakhir berisi hari ini. */
  batang: BatangUntung[];
  hariTercatat: number;
  total: UntungRiil;
  /** Rata-rata dari porsi yang ikut dihitung. null kalau belum ada. */
  untungPerPorsi: Rupiah | null;
  /** Perkiraan tambahan untung kalau porsi yang sama dijual di harga minimal. */
  tambahan: Rupiah;
  /** Porsi yang harganya belum dipasang, jadi tidak ikut dijumlah. */
  porsiBelumDihitung: number;
  /** Periode sepanjang ini tepat sebelumnya. null kalau tidak ada catatan. */
  sebelumnya: { untung: Rupiah; hariTercatat: number } | null;
}

/** Rata-rata untung per porsi, dibulatkan ke rupiah terdekat. */
export function rataPerPorsi(untung: Rupiah, porsi: number): Rupiah | null {
  return porsi > 0 ? Math.round(untung / porsi) : null;
}

/** Rekapan beranda. Empat minggu, bukan sebulan, supaya jumlah akhir pekannya selalu sama. */
export function ringkasPeriode(data: DataCatat, hariTerakhir: string, periode: Periode): RingkasanPeriode {
  const { batang: jumlahBatang, hari: hariPerBatang } = PERIODE[periode];
  const panjang = jumlahBatang * hariPerBatang;

  const rentang = (awal: string, akhir: string) => {
    const catatan = data.catatan.filter((c) => c.tanggal >= awal && c.tanggal <= akhir);
    return { hariTercatat: catatan.length, total: hitungUntungRiil(data, catatan.flatMap((c) => c.items)) };
  };

  const batang = Array.from({ length: jumlahBatang }, (_, i): BatangUntung => {
    const akhir = mundurHari(hariTerakhir, (jumlahBatang - 1 - i) * hariPerBatang);
    const awal = mundurHari(akhir, hariPerBatang - 1);
    const { hariTercatat, total } = rentang(awal, akhir);
    return { awal, akhir, hariTercatat, porsi: total.porsi, untung: total.untung };
  });

  const { hariTercatat, total } = rentang(batang[0].awal, hariTerakhir);
  const lalu = rentang(mundurHari(hariTerakhir, 2 * panjang - 1), mundurHari(hariTerakhir, panjang));
  const porsiBelumDihitung = total.belumDihitung.reduce((n, b) => n + b.porsi, 0);
  return {
    batang,
    hariTercatat,
    total,
    untungPerPorsi: rataPerPorsi(total.untung, total.porsi - porsiBelumDihitung),
    tambahan: total.saran.reduce((n, s) => n + s.untungDiHargaMinimal - s.untungSekarang, 0),
    porsiBelumDihitung,
    sebelumnya: lalu.hariTercatat > 0 ? { untung: lalu.total.untung, hariTercatat: lalu.hariTercatat } : null,
  };
}

export interface HargaBermasalah {
  menuId: string;
  menuNama: string;
  kanalId: string;
  kanalNama: string;
  status: StatusHarga;
  harga: Rupiah;
  hargaMinimal: Rupiah;
  untung: Rupiah;
}

/** Harga terpasang yang rugi atau tipis, untung per porsi paling kecil dulu. */
export function hargaBermasalah(ringkasan: RingkasanUsaha): HargaBermasalah[] {
  return ringkasan.menu
    .flatMap((m) =>
      m.lengkap
        ? m.kanal.flatMap((b) =>
            b.terpasang && b.terpasang.status !== "hijau"
              ? [
                  {
                    menuId: m.id,
                    menuNama: m.nama,
                    kanalId: b.kanal.id,
                    kanalNama: b.kanal.nama,
                    status: b.terpasang.status,
                    harga: b.terpasang.harga,
                    hargaMinimal: b.hargaMinimal,
                    untung: b.terpasang.untung,
                  },
                ]
              : [],
          )
        : [],
    )
    .sort((a, b) => a.untung - b.untung);
}
