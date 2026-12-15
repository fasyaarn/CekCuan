/**
 * Ubah data usaha (F3: menu dan bahan). Fungsi murni: menerima data, mengembalikan data baru.
 * Tidak tahu soal localStorage atau Supabase: dipakai mode demo dan server action /app/menu.
 */
import type { Bahan, Menu } from "../types";
import type { DataDemo } from "./contoh";

/** id acak untuk menu/bahan baru. */
export function idBaru(): string {
  return crypto.randomUUID();
}

/** Tambah menu baru, atau ganti menu dengan id yang sama. */
export function simpanMenu(data: DataDemo, menu: Menu): DataDemo {
  const ada = data.menu.some((m) => m.id === menu.id);
  return {
    ...data,
    menu: ada ? data.menu.map((m) => (m.id === menu.id ? menu : m)) : [...data.menu, menu],
  };
}

/** Hapus menu beserta catatan jualannya (harga terpasang ikut hilang karena tersimpan di menu). */
export function hapusMenu(data: DataDemo, menuId: string): DataDemo {
  return {
    ...data,
    menu: data.menu.filter((m) => m.id !== menuId),
    catatan: data.catatan.map((c) => ({ ...c, items: c.items.filter((i) => i.menuId !== menuId) })),
  };
}

/** Tambah bahan baru, atau ganti bahan dengan id yang sama. */
export function simpanBahan(data: DataDemo, bahan: Bahan): DataDemo {
  const ada = data.bahan.some((b) => b.id === bahan.id);
  return {
    ...data,
    bahan: ada ? data.bahan.map((b) => (b.id === bahan.id ? bahan : b)) : [...data.bahan, bahan],
  };
}

/** Menu yang memakai bahan ini. Bahan yang masih dipakai tidak boleh dihapus. */
export function menuPemakai(data: { menu: Menu[] }, bahanId: string): Menu[] {
  return data.menu.filter((m) => m.resep.some((r) => r.bahanId === bahanId));
}

export function hapusBahan(data: DataDemo, bahanId: string): DataDemo {
  if (menuPemakai(data, bahanId).length > 0) {
    throw new Error("Bahan masih dipakai di resep");
  }
  return { ...data, bahan: data.bahan.filter((b) => b.id !== bahanId) };
}

// ---------------------------------- Validasi ----------------------------------
// Pesan galat menjelaskan cara memperbaiki (aturan AGENTS.md).

export interface IsianBahan {
  nama: string;
  satuan: Bahan["satuan"];
  hargaBeli: number | null;
  isiBeli: number | null;
}

export type GalatBahan = Partial<Record<"nama" | "hargaBeli" | "isiBeli", string>>;

export function periksaBahan(isian: IsianBahan, data: { bahan: Bahan[] }, idSendiri?: string): GalatBahan {
  const galat: GalatBahan = {};
  const nama = isian.nama.trim();
  if (!nama) galat.nama = "Isi nama bahan, mis. Ayam atau Gula pasir.";
  else if (nama.length > 100) galat.nama = "Nama bahan maksimal 100 huruf.";
  else if (data.bahan.some((b) => b.id !== idSendiri && b.nama.trim().toLowerCase() === nama.toLowerCase()))
    galat.nama = "Bahan dengan nama ini sudah ada. Pakai nama lain atau ubah bahan yang lama.";

  if (isian.hargaBeli === null) galat.hargaBeli = "Isi harga sekali beli. Tulis 0 kalau gratis.";
  if (isian.isiBeli === null || isian.isiBeli <= 0)
    galat.isiBeli = "Isi berapa banyak yang kamu dapat sekali beli, mis. 1.000 gram.";
  return galat;
}

export interface IsianMenu {
  nama: string;
  resep: { bahanId: string; takaran: number | null }[];
}

export interface GalatMenu {
  nama?: string;
  resep?: string;
  /** Galat per baris resep, key = bahanId. */
  takaran: Record<string, string>;
}

export function periksaMenu(isian: IsianMenu, data: { menu: Menu[] }, idSendiri?: string): GalatMenu {
  const galat: GalatMenu = { takaran: {} };
  const nama = isian.nama.trim();
  if (!nama) galat.nama = "Isi nama menu, mis. Ayam geprek.";
  else if (nama.length > 100) galat.nama = "Nama menu maksimal 100 huruf.";
  else if (data.menu.some((m) => m.id !== idSendiri && m.nama.trim().toLowerCase() === nama.toLowerCase()))
    galat.nama = "Menu dengan nama ini sudah ada. Pakai nama lain.";

  if (isian.resep.length === 0) galat.resep = "Tambahkan minimal satu bahan supaya modalnya bisa dihitung.";
  for (const r of isian.resep) {
    if (r.takaran === null || r.takaran <= 0) galat.takaran[r.bahanId] = "Isi takaran untuk satu porsi.";
  }
  return galat;
}

export function adaGalat(galat: GalatBahan | GalatMenu): boolean {
  return Object.entries(galat).some(([k, v]) =>
    k === "takaran" ? Object.keys(v as Record<string, string>).length > 0 : Boolean(v),
  );
}

/** Pasang harga satu menu per kanal; null = tidak dijual di kanal itu. */
export function pasangHarga(data: DataDemo, menuId: string, isian: Record<string, number | null>): DataDemo {
  const hargaTerpasang = Object.fromEntries(
    Object.entries(isian).filter((e): e is [string, number] => e[1] !== null && data.kanal.some((k) => k.id === e[0])),
  );
  return { ...data, menu: data.menu.map((m) => (m.id === menuId ? { ...m, hargaTerpasang } : m)) };
}
