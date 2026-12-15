/**
 * Simulasi bahan naik: apa yang terjadi pada modal dan status harga kalau satu bahan berubah harga.
 * Tanpa rumus baru: ringkasUsaha() dijalankan dua kali, dengan harga lama dan harga baru.
 */
import { ringkasUsaha, type BarisKanal, type DataRingkasan, type RingkasanUsaha } from "../demo/ringkasan";
import type { Rupiah } from "../types";

export interface DampakKanal {
  sebelum: BarisKanal;
  sesudah: BarisKanal;
}

export interface DampakMenu {
  id: string;
  nama: string;
  modalSebelum: Rupiah;
  modalSesudah: Rupiah;
  kanal: DampakKanal[];
}

export interface HasilBahan {
  sesudah: RingkasanUsaha;
  /** Hanya menu yang memakai bahan ini dan modalnya bisa dihitung. */
  menu: DampakMenu[];
  /** Harga terpasang yang tadinya aman lalu jadi tipis atau rugi, atau tipis jadi rugi. */
  memburuk: number;
}

const PARAH = { hijau: 0, kuning: 1, merah: 2 };

export function simulasiBahan(data: DataRingkasan, bahanId: string, hargaBaru: Rupiah): HasilBahan {
  const sebelum = ringkasUsaha(data);
  const sesudah = ringkasUsaha({
    ...data,
    bahan: data.bahan.map((b) => (b.id === bahanId ? { ...b, hargaBeli: hargaBaru } : b)),
  });
  const pemakai = new Set(data.menu.filter((m) => m.resep.some((r) => r.bahanId === bahanId)).map((m) => m.id));

  const menu = sebelum.menu.flatMap((a, i): DampakMenu[] => {
    const b = sesudah.menu[i];
    if (!pemakai.has(a.id) || !a.lengkap || !b.lengkap) return [];
    return [
      {
        id: a.id,
        nama: a.nama,
        modalSebelum: a.hpp,
        modalSesudah: b.hpp,
        kanal: a.kanal.map((k, n) => ({ sebelum: k, sesudah: b.kanal[n] })),
      },
    ];
  });

  const memburuk = menu
    .flatMap((m) => m.kanal)
    .filter(
      ({ sebelum: a, sesudah: b }) =>
        a.terpasang && b.terpasang && PARAH[b.terpasang.status] > PARAH[a.terpasang.status],
    ).length;

  return { sesudah, menu, memburuk };
}

/** Harga beli setelah naik sekian persen, dibulatkan ke rupiah. */
export function hargaNaik(harga: Rupiah, persen: number): Rupiah {
  return Math.round((harga * (100 + persen)) / 100);
}
