/**
 * Helper angka kecil yang dipakai semua modul pricing.
 *
 * Kenapa perlu? Komputer menyimpan desimal secara tidak persis:
 *   16500 / (1 - 0.2) = 20625.000000000004   (bukan 20625)
 * Kalau langsung di-Math.ceil, hasilnya 20626 — salah Rp1.
 * Jadi persen diubah ke "basis poin" (1% = 100 bp) supaya hitungannya integer.
 */

const BASIS = 10_000; // 100% = 10.000 basis poin

/** 20 → 2000, 12.5 → 1250. */
export function keBasisPoin(persen: number): number {
  return Math.round(persen * 100);
}

/** Pembagian bulat ke atas untuk dua bilangan bulat positif. */
export function bagiKeAtas(a: number, b: number): number {
  return Math.floor((a + b - 1) / b);
}

/** Potongan persen dari sebuah harga, dibulatkan ke rupiah terdekat. */
export function potonganPersen(harga: number, persen: number): number {
  return Math.round((harga * keBasisPoin(persen)) / BASIS);
}

/**
 * Bulat ke atas untuk biaya. Toleransi kecil menyerap error desimal,
 * mis. 4500.0000000001 tetap jadi 4500, bukan 4501.
 */
export function biayaKeAtas(x: number): number {
  return Math.ceil(x - 1e-9);
}

/** Bulatkan harga ke atas ke kelipatan tertentu, mis. 20625 → 21000 (kelipatan 500). */
export function bulatkanHarga(harga: number, kelipatan = 500): number {
  if (kelipatan <= 0) return harga;
  return Math.ceil(harga / kelipatan) * kelipatan;
}

export function pastikanTidakNegatif(nilai: number, nama: string): void {
  if (!Number.isFinite(nilai) || nilai < 0) {
    throw new RangeError(`${nama} harus angka 0 atau lebih (dapat: ${nilai})`);
  }
}

/** Uang harus rupiah bulat dan tidak negatif. 12500.5 ditolak. */
export function pastikanRupiah(nilai: number, nama: string): void {
  pastikanTidakNegatif(nilai, nama);
  if (!Number.isInteger(nilai)) {
    throw new RangeError(`${nama} harus rupiah bulat tanpa desimal (dapat: ${nilai})`);
  }
}

export function pastikanPositif(nilai: number, nama: string): void {
  if (!Number.isFinite(nilai) || nilai <= 0) {
    throw new RangeError(`${nama} harus lebih dari 0 (dapat: ${nilai})`);
  }
}

export { BASIS };
