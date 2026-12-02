/**
 * Angka contoh ayam geprek, sama dengan dokumen rencana dan test lib/pricing.
 * Dipakai landing page dan katalog design system. Data demo lengkap (F2) menyusul di folder ini.
 *
 * UMKM fiktif. Nama kanal sengaja generik (aturan lomba: tanpa unsur promosi).
 */
import type { Kanal, Rupiah } from "../types";

/** Modal bahan Rp10.000 + biaya tersembunyi Rp2.000. */
export const MODAL_BAHAN_GEPREK: Rupiah = 10_000;
export const HPP_GEPREK: Rupiah = 12_000;
export const TARGET_UNTUNG_GEPREK: Rupiah = 3_000;
/** Harga yang dipukul rata di semua kanal. */
export const HARGA_RATA_GEPREK: Rupiah = 17_000;

export const KANAL_CONTOH: Kanal[] = [
  { id: "offline", nama: "Jual langsung", komisiPersen: 0, pajakPersen: 0, biayaTetapPerTransaksi: 0, kemasan: 0 },
  { id: "wa", nama: "Pesan lewat WA", komisiPersen: 0, pajakPersen: 0, biayaTetapPerTransaksi: 0, kemasan: 1_500 },
  { id: "ojol", nama: "Ojol, komisi 20%", komisiPersen: 20, pajakPersen: 0, biayaTetapPerTransaksi: 0, kemasan: 1_500 },
];
