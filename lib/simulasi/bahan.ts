/**
 * Dampak satu bahan berubah (harga, isi, atau satuannya) pada modal dan status harga.
 * Dipakai simulasi bahan naik dan peringatan setelah bahan disimpan.
 * Tanpa rumus baru: ringkasUsaha() dijalankan dua kali, dengan bahan lama dan bahan baru.
 */
import { hargaBermasalah, type HargaBermasalah } from "../demo/catatan";
import { ringkasUsaha, type BarisKanal, type DataRingkasan, type RingkasanUsaha } from "../demo/ringkasan";
import type { Bahan, Rupiah } from "../types";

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
  memburuk: HargaBermasalah[];
}

const PARAH = { hijau: 0, kuning: 1, merah: 2 };

export function simulasiBahan(data: DataRingkasan, bahanBaru: Bahan): HasilBahan {
  const sebelum = ringkasUsaha(data);
  const sesudah = ringkasUsaha({
    ...data,
    bahan: data.bahan.map((b) => (b.id === bahanBaru.id ? bahanBaru : b)),
  });
  const pemakai = new Set(data.menu.filter((m) => m.resep.some((r) => r.bahanId === bahanBaru.id)).map((m) => m.id));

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

  const turun = new Set(
    menu.flatMap((m) =>
      m.kanal
        .filter(
          ({ sebelum: a, sesudah: b }) =>
            a.terpasang && b.terpasang && PARAH[b.terpasang.status] > PARAH[a.terpasang.status],
        )
        .map((k) => `${m.id}|${k.sebelum.kanal.id}`),
    ),
  );
  const memburuk = hargaBermasalah(sesudah).filter((h) => turun.has(`${h.menuId}|${h.kanalId}`));

  return { sesudah, menu, memburuk };
}

/** Harga beli setelah naik sekian persen, dibulatkan ke rupiah. */
export function hargaNaik(harga: Rupiah, persen: number): Rupiah {
  return Math.round((harga * (100 + persen)) / 100);
}
