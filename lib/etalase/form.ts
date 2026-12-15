/**
 * Isian etalase (F7). Dipakai di browser dan di server.
 * Aturan slug dan nomor WA sama dengan pengaman di database.
 */
export interface IsianEtalase {
  nama: string;
  slug: string;
  /** Seperti yang diketik: "0812-3456-7890" boleh. */
  nomorWa: string;
  /** "" = etalase tidak ditampilkan. */
  kanalId: string;
}

/** "0812 3456-7890" / "+62812..." / "812..." → "62812...". */
export function rapikanWa(teks: string): string {
  const angka = teks.replace(/\D/g, "");
  if (angka.startsWith("0")) return `62${angka.slice(1)}`;
  if (angka.startsWith("8")) return `62${angka}`;
  return angka;
}

/** Objek kosong = boleh disimpan. */
export function periksaEtalase(isian: IsianEtalase): Partial<Record<keyof IsianEtalase, string>> {
  const g: Partial<Record<keyof IsianEtalase, string>> = {};
  const nama = isian.nama.trim();
  if (!nama || nama.length > 100) g.nama = "Isi nama usaha, paling panjang 100 huruf.";
  if (!/^[a-z0-9-]{3,50}$/.test(isian.slug)) {
    g.slug = "Pakai 3–50 huruf kecil, angka, atau tanda hubung. Contoh: geprek-bu-sari.";
  }
  if (!/^62[0-9]{8,13}$/.test(rapikanWa(isian.nomorWa))) g.nomorWa = "Isi nomor WhatsApp, contoh 081234567890.";
  return g;
}
