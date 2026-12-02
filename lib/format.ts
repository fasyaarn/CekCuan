/**
 * Format dan parse angka untuk TAMPILAN dan INPUT saja.
 * Hitungan harga tetap lewat lib/pricing.
 */

const angka = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 2 });

/** 12500 → "12.500", 12.5 → "12,5". */
export function formatAngka(n: number): string {
  return angka.format(n);
}

/** 12500 → "Rp12.500", -900 → "−Rp900". */
export function formatRupiah(n: number): string {
  return n < 0 ? `−Rp${angka.format(-n)}` : `Rp${angka.format(n)}`;
}

/** Batas digit supaya angka tidak melewati batas aman JavaScript. */
const MAKS_DIGIT = 12;

/** Teks input rupiah/bilangan bulat → angka. "12.500" → 12500, "" → null. */
export function parseBulat(teks: string): number | null {
  const digit = teks.replace(/\D/g, "").replace(/^0+(?=\d)/, "").slice(0, MAKS_DIGIT);
  return digit === "" ? null : Number(digit);
}

/**
 * Rapikan teks input desimal gaya Indonesia: titik jadi koma, satu koma saja,
 * maksimal 2 angka di belakang koma. "12.5" → "12,5", "1,234" → "1,23".
 */
export function rapikanDesimal(teks: string): string {
  const bersih = teks.replace(/\./g, ",").replace(/[^\d,]/g, "");
  const [bulat, ...sisa] = bersih.split(",");
  const depan = bulat.slice(0, MAKS_DIGIT);
  return sisa.length === 0 ? depan : `${depan},${sisa.join("").slice(0, 2)}`;
}

/** Teks desimal → angka. "12,5" → 12.5, "12," → 12, "" → null. */
export function parseDesimal(teks: string): number | null {
  const rapi = rapikanDesimal(teks);
  if (rapi === "" || rapi === ",") return null;
  return Number(rapi.replace(",", "."));
}
