/**
 * Simulator promo: untung per porsi setelah diskon yang ditanggung penjual.
 *
 * Asumsi: komisi platform dihitung dari harga SETELAH diskon.
 * Aturan tiap platform bisa beda — tampilkan asumsi ini di UI.
 */
import type { Kanal, Persen, Rupiah, StatusHarga } from "../types";
import { pastikanTidakNegatif, potonganPersen } from "./angka";
import { hitungUntung, statusHarga, type RincianUntung } from "./harga";

export function simulasiPromo(
  hargaJual: Rupiah,
  diskonPersen: Persen,
  hpp: Rupiah,
  kanal: Kanal,
  targetUntung: Rupiah,
): RincianUntung & { hargaSetelahDiskon: Rupiah; diskon: Rupiah; status: StatusHarga } {
  pastikanTidakNegatif(diskonPersen, "Diskon");
  if (diskonPersen > 100) throw new RangeError("Diskon tidak boleh lebih dari 100%");

  const diskon = potonganPersen(hargaJual, diskonPersen);
  const hargaSetelahDiskon = hargaJual - diskon;
  const rincian = hitungUntung(hargaSetelahDiskon, hpp, kanal);

  return {
    ...rincian,
    hargaJual,
    diskon,
    hargaSetelahDiskon,
    status: statusHarga(rincian.untung, targetUntung),
  };
}
