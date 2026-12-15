/**
 * Ringkasan satu usaha untuk layar: HPP tiap menu, harga minimal dan status tiap kanal.
 * Semua angka dihitung lewat lib/pricing; file ini hanya menyusunnya.
 */
import {
  cekKesehatanHarga,
  hargaSaran,
  hitungBiayaTersembunyi,
  hitungModalBahan,
  type RincianUntung,
} from "../pricing";
import type { Bahan, BiayaTetap, Kanal, Menu, Rupiah, Satuan, StatusHarga, Usaha } from "../types";

/**
 * Data yang dibutuhkan ringkasan. DataDemo (localStorage) memenuhinya,
 * begitu juga data akun dari Supabase di /app/harga (F6).
 */
export interface DataRingkasan {
  usaha: Pick<Usaha, "targetUntungPerPorsi">;
  bahan: Bahan[];
  menu: Menu[];
  biayaTetap: BiayaTetap[];
  kanal: Kanal[];
}

export interface BarisKanal {
  kanal: Kanal;
  /** Harga minimal yang sudah dibulatkan, siap dipasang. */
  hargaMinimal: Rupiah;
  /** Kosong kalau harga di kanal ini belum diisi. */
  terpasang?: { harga: Rupiah; untung: Rupiah; status: StatusHarga; rincian: RincianUntung };
}

export interface BarisBahan {
  nama: string;
  takaran: number;
  satuan: Satuan;
  biaya: Rupiah;
}

export type RingkasanMenu =
  | {
      id: string;
      nama: string;
      lengkap: true;
      modalBahan: Rupiah;
      tersembunyi: Rupiah;
      hpp: Rupiah;
      bahan: BarisBahan[];
      kanal: BarisKanal[];
    }
  | { id: string; nama: string; lengkap: false; galat: string };

export interface RingkasanUsaha {
  menu: RingkasanMenu[];
  /** Jumlah harga terpasang per status, untuk kalimat ringkasan di atas. */
  hitungStatus: Record<StatusHarga, number>;
}

export function ringkasUsaha(data: DataRingkasan): RingkasanUsaha {
  const hitungStatus: Record<StatusHarga, number> = { hijau: 0, kuning: 0, merah: 0 };
  const target = data.usaha.targetUntungPerPorsi;

  let tersembunyi: Rupiah;
  try {
    tersembunyi = hitungBiayaTersembunyi(data.biayaTetap);
  } catch (e) {
    const galat = pesanGalat(e);
    return { menu: data.menu.map((m) => ({ id: m.id, nama: m.nama, lengkap: false, galat })), hitungStatus };
  }

  const menu = data.menu.map((m): RingkasanMenu => {
    try {
      const modalBahan = hitungModalBahan(m, data.bahan);
      const hpp = modalBahan + tersembunyi;

      const bahan = m.resep.map((item): BarisBahan => {
        const b = data.bahan.find((x) => x.id === item.bahanId)!; // sudah dicek hitungModalBahan
        return {
          nama: b.nama,
          takaran: item.takaran,
          satuan: b.satuan,
          biaya: hitungModalBahan({ ...m, resep: [item] }, data.bahan),
        };
      });

      const kanal = data.kanal.map((k): BarisKanal => {
        const harga = m.hargaTerpasang?.[k.id];
        const baris: BarisKanal = { kanal: k, hargaMinimal: hargaSaran(hpp, k, target) };
        if (harga !== undefined) {
          const { status, ...rincian } = cekKesehatanHarga(harga, hpp, k, target);
          baris.terpasang = { harga, untung: rincian.untung, status, rincian };
          hitungStatus[status] += 1;
        }
        return baris;
      });

      return { id: m.id, nama: m.nama, lengkap: true, modalBahan, tersembunyi, hpp, bahan, kanal };
    } catch (e) {
      return { id: m.id, nama: m.nama, lengkap: false, galat: pesanGalat(e) };
    }
  });

  return { menu, hitungStatus };
}

/** Biaya lain per porsi satu per satu, dibulatkan ke atas lewat lib/pricing. */
export function rincianBiayaLain(daftar: BiayaTetap[]): { biaya: BiayaTetap; perPorsi: Rupiah }[] {
  return daftar.map((biaya) => {
    try {
      return { biaya, perPorsi: hitungBiayaTersembunyi([biaya]) };
    } catch {
      return { biaya, perPorsi: 0 };
    }
  });
}

function pesanGalat(e: unknown): string {
  return e instanceof Error ? e.message : "Ada angka yang belum benar";
}
