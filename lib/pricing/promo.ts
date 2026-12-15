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

/**
 * Diskon terbesar (persen bulat 0–100) yang masih aman untuk satu harga.
 * - tidakRugi  : untung masih di atas 0 (bukan merah)
 * - capaiTarget: untung masih mencapai target (hijau)
 * null = tanpa diskon pun sudah tidak memenuhi syarat itu.
 *
 * Dicek naik dari 0% dan berhenti di persen pertama yang gagal,
 * supaya pembulatan rupiah tidak membuat hasilnya meloncat.
 */
export function batasDiskon(
  hargaJual: Rupiah,
  hpp: Rupiah,
  kanal: Kanal,
  targetUntung: Rupiah,
): { tidakRugi: Persen | null; capaiTarget: Persen | null } {
  let tidakRugi: Persen | null = null;
  let capaiTarget: Persen | null = null;
  let masihTarget = true;

  for (let d = 0; d <= 100; d++) {
    const { status } = simulasiPromo(hargaJual, d, hpp, kanal, targetUntung);
    if (status === "merah") break;
    tidakRugi = d;
    if (masihTarget && status === "hijau") capaiTarget = d;
    else masihTarget = false;
  }

  return { tidakRugi, capaiTarget };
}
