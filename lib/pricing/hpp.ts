/**
 * HPP (Harga Pokok Penjualan) per porsi = modal bahan + biaya tersembunyi.
 */
import type { Bahan, BiayaTetap, Menu, Rupiah } from "../types";
import { biayaKeAtas, pastikanPositif, pastikanRupiah, pastikanTidakNegatif } from "./angka";

/** Modal bahan satu porsi, dari resep menu. */
export function hitungModalBahan(menu: Menu, daftarBahan: Bahan[]): Rupiah {
  let total = 0;
  for (const item of menu.resep) {
    const bahan = daftarBahan.find((b) => b.id === item.bahanId);
    if (!bahan) throw new Error(`Bahan "${item.bahanId}" tidak ditemukan`);
    pastikanRupiah(bahan.hargaBeli, `Harga ${bahan.nama}`);
    pastikanPositif(bahan.isiBeli, `Isi ${bahan.nama}`);
    pastikanTidakNegatif(item.takaran, `Takaran ${bahan.nama}`);

    // Harga per satuan × takaran. Contoh: Rp35.000/1000 g × 150 g = Rp5.250
    total += (bahan.hargaBeli * item.takaran) / bahan.isiBeli;
  }
  // Dibulatkan sekali di akhir, ke atas, supaya modal tidak pernah kekecilan.
  return biayaKeAtas(total);
}

/** Satu biaya tersembunyi diubah jadi rupiah per porsi (belum dibulatkan). */
export function biayaPerPorsi(biaya: BiayaTetap): number {
  switch (biaya.jenis) {
    case "gas":
      pastikanRupiah(biaya.hargaTabung, "Harga tabung gas");
      pastikanPositif(biaya.porsiPerTabung, "Porsi per tabung");
      return biaya.hargaTabung / biaya.porsiPerTabung;
    case "listrik":
    case "lainnya":
      pastikanRupiah(biaya.biayaPerBulan, "Biaya per bulan");
      pastikanPositif(biaya.porsiPerBulan, "Porsi per bulan");
      return biaya.biayaPerBulan / biaya.porsiPerBulan;
    case "tenaga":
      pastikanTidakNegatif(biaya.jamPerHari, "Jam kerja per hari");
      pastikanRupiah(biaya.upahPerJam, "Upah per jam");
      pastikanPositif(biaya.porsiPerHari, "Porsi per hari");
      return (biaya.jamPerHari * biaya.upahPerJam) / biaya.porsiPerHari;
    case "alat":
      pastikanRupiah(biaya.hargaAlat, "Harga alat");
      pastikanPositif(biaya.umurBulan, "Umur alat");
      pastikanPositif(biaya.porsiPerBulan, "Porsi per bulan");
      // Penyusutan: harga alat dibagi rata ke semua porsi selama umurnya.
      return biaya.hargaAlat / (biaya.umurBulan * biaya.porsiPerBulan);
  }
}

/** Total biaya tersembunyi per porsi. */
export function hitungBiayaTersembunyi(daftar: BiayaTetap[]): Rupiah {
  const total = daftar.reduce((jumlah, b) => jumlah + biayaPerPorsi(b), 0);
  return biayaKeAtas(total);
}

/** HPP riil per porsi = modal bahan + biaya tersembunyi. */
export function hitungHpp(
  menu: Menu,
  daftarBahan: Bahan[],
  biayaTersembunyi: BiayaTetap[],
): { modalBahan: Rupiah; tersembunyi: Rupiah; hpp: Rupiah } {
  const modalBahan = hitungModalBahan(menu, daftarBahan);
  const tersembunyi = hitungBiayaTersembunyi(biayaTersembunyi);
  return { modalBahan, tersembunyi, hpp: modalBahan + tersembunyi };
}
