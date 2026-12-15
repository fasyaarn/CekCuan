/**
 * Membagi harga jual jadi bagian-bagian untuk digambar (components/ui/batang-harga.tsx).
 * Angkanya dari hitungUntung() di lib/pricing; di sini hanya disusun, tidak dihitung ulang.
 */
import type { RincianUntung } from "../pricing";
import type { Rupiah } from "../types";

export type JenisBagian = "potongan" | "kemasan" | "modal";

export interface BagianHarga {
  jenis: JenisBagian;
  /** Biaya sebenarnya, untuk teks. */
  nilai: Rupiah;
  /** Yang tertutup oleh harga jual, untuk lebar batang. Lebih kecil dari nilai kalau rugi. */
  tertutup: Rupiah;
}

export interface PembagianHarga {
  hargaJual: Rupiah;
  /** Hanya biaya yang lebih dari 0. */
  biaya: BagianHarga[];
  /** 0 kalau impas atau rugi. */
  untung: Rupiah;
  /** Biaya yang tidak tertutup harga jual. 0 kalau tidak rugi. */
  kurang: Rupiah;
}

/**
 * Harga jual dipakai menutup biaya berurutan: potongan kanal (langsung dipotong platform),
 * kemasan, lalu modal. Sisanya untung. Jumlah semua `tertutup` + untung = harga jual.
 */
export function bagiHarga(r: RincianUntung): PembagianHarga {
  const daftar: [JenisBagian, Rupiah][] = [
    ["potongan", r.komisi + r.pajak + r.biayaTetap],
    ["kemasan", r.kemasan],
    ["modal", r.hpp],
  ];

  let sisa = r.hargaJual;
  const biaya: BagianHarga[] = [];
  for (const [jenis, nilai] of daftar) {
    if (nilai <= 0) continue;
    const tertutup = Math.min(nilai, sisa);
    sisa -= tertutup;
    biaya.push({ jenis, nilai, tertutup });
  }
  return { hargaJual: r.hargaJual, biaya, untung: sisa, kurang: Math.max(0, -r.untung) };
}
