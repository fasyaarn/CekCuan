/**
 * Isian simulator promo (F9). Tidak disimpan ke database, hanya dihitung di layar.
 */
import { HARGA_MAKS } from "../harga/form";

export interface IsianPromo {
  harga: number | null;
  diskon: number | null;
}

/** Objek kosong = semua isian sudah benar dan siap dihitung. */
export function periksaPromo(isian: IsianPromo): Partial<Record<keyof IsianPromo, string>> {
  const g: Partial<Record<keyof IsianPromo, string>> = {};
  const { harga, diskon } = isian;

  if (harga === null) g.harga = "Isi harga normal menu ini di kanal tersebut.";
  else if (!Number.isFinite(harga) || harga <= 0) g.harga = "Harga harus lebih dari Rp0.";
  else if (!Number.isInteger(harga)) g.harga = "Tulis rupiah bulat tanpa koma.";
  else if (harga > HARGA_MAKS) g.harga = "Harganya terlalu besar. Cek lagi jumlah nolnya.";

  if (diskon === null) g.diskon = "Isi besar diskon. Tulis 0 kalau tidak ada.";
  else if (!Number.isFinite(diskon) || diskon < 0) g.diskon = "Diskon tidak boleh minus.";
  else if (diskon > 100) g.diskon = "Diskon paling besar 100%.";

  return g;
}
