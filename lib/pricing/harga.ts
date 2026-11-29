/**
 * Harga minimal per kanal dan cek kesehatan harga.
 *
 * Rumus (dari rencana proyek):
 *   harga minimal = (HPP + kemasan + biaya tetap per transaksi + target untung)
 *                   ÷ (1 − komisi% − pajak%)
 *
 * Kenapa dibagi, bukan ditambah? Karena komisi dipotong dari HARGA JUAL,
 * bukan dari modal. Kalau komisi 20%, yang kita terima cuma 80% harga jual.
 * Jadi harga jual harus cukup besar supaya 80%-nya menutup semua biaya.
 */
import type { Kanal, Rupiah, StatusHarga } from "../types";
import {
  BASIS,
  bagiKeAtas,
  bulatkanHarga,
  keBasisPoin,
  pastikanRupiah,
  pastikanTidakNegatif,
  potonganPersen,
} from "./angka";

function validasiKanal(kanal: Kanal): number {
  pastikanTidakNegatif(kanal.komisiPersen, `Komisi ${kanal.nama}`);
  pastikanTidakNegatif(kanal.pajakPersen, `Pajak ${kanal.nama}`);
  pastikanRupiah(kanal.biayaTetapPerTransaksi, `Biaya tetap ${kanal.nama}`);
  pastikanRupiah(kanal.kemasan, `Kemasan ${kanal.nama}`);

  const totalPotonganBp = keBasisPoin(kanal.komisiPersen) + keBasisPoin(kanal.pajakPersen);
  if (totalPotonganBp >= BASIS) {
    // Kalau potongan 100% atau lebih, berapa pun harganya kita terima Rp0.
    throw new RangeError(
      `Komisi + pajak ${kanal.nama} tidak boleh 100% atau lebih`,
    );
  }
  return totalPotonganBp;
}

/**
 * Harga minimal persis (belum dibulatkan ke kelipatan), dalam rupiah bulat ke atas.
 * Contoh geprek GoFood: (12.000 + 1.500 + 0 + 3.000) ÷ 0,8 = 20.625
 */
export function hargaMinimal(hpp: Rupiah, kanal: Kanal, targetUntung: Rupiah): Rupiah {
  pastikanRupiah(hpp, "HPP");
  pastikanRupiah(targetUntung, "Target untung");
  const totalPotonganBp = validasiKanal(kanal);

  const biaya = hpp + kanal.kemasan + kanal.biayaTetapPerTransaksi + targetUntung;
  // biaya ÷ (1 − potongan)  ==  biaya × 10.000 ÷ (10.000 − potongan_bp)  → semua integer
  return bagiKeAtas(biaya * BASIS, BASIS - totalPotonganBp);
}

/** Harga minimal yang sudah dibulatkan ke atas supaya enak dipasang (default kelipatan Rp500). */
export function hargaSaran(
  hpp: Rupiah,
  kanal: Kanal,
  targetUntung: Rupiah,
  kelipatan = 500,
): Rupiah {
  return bulatkanHarga(hargaMinimal(hpp, kanal, targetUntung), kelipatan);
}

export interface RincianUntung {
  hargaJual: Rupiah;
  komisi: Rupiah;
  pajak: Rupiah;
  biayaTetap: Rupiah;
  /** Uang yang benar-benar masuk ke penjual. */
  diterima: Rupiah;
  kemasan: Rupiah;
  hpp: Rupiah;
  /** diterima − HPP − kemasan. Bisa negatif (rugi). */
  untung: Rupiah;
}

/** Untung per porsi kalau dijual di harga tertentu pada kanal tertentu. */
export function hitungUntung(hargaJual: Rupiah, hpp: Rupiah, kanal: Kanal): RincianUntung {
  pastikanRupiah(hargaJual, "Harga jual");
  pastikanRupiah(hpp, "HPP");
  validasiKanal(kanal);

  const komisi = potonganPersen(hargaJual, kanal.komisiPersen);
  const pajak = potonganPersen(hargaJual, kanal.pajakPersen);
  const biayaTetap = kanal.biayaTetapPerTransaksi;
  const diterima = hargaJual - komisi - pajak - biayaTetap;
  const untung = diterima - hpp - kanal.kemasan;

  return { hargaJual, komisi, pajak, biayaTetap, diterima, kemasan: kanal.kemasan, hpp, untung };
}

/**
 * Status kesehatan harga:
 * - hijau : untung ≥ target
 * - kuning: untung di atas 0 tapi di bawah target
 * - merah : untung 0 atau minus (tidak menutup biaya)
 */
export function statusHarga(untung: Rupiah, targetUntung: Rupiah): StatusHarga {
  // Merah dicek duluan: kalau target diisi 0, impas (untung 0) tetap merah, bukan hijau.
  if (untung <= 0) return "merah";
  if (untung >= targetUntung) return "hijau";
  return "kuning";
}

/** Cek satu harga terpasang: rincian untung + status warnanya. */
export function cekKesehatanHarga(
  hargaJual: Rupiah,
  hpp: Rupiah,
  kanal: Kanal,
  targetUntung: Rupiah,
): RincianUntung & { status: StatusHarga } {
  const rincian = hitungUntung(hargaJual, hpp, kanal);
  return { ...rincian, status: statusHarga(rincian.untung, targetUntung) };
}
