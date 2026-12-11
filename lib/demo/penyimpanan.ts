/**
 * Penyimpanan mode demo di localStorage browser. Tanpa akun, tanpa database:
 * demo tetap jalan walau Supabase bermasalah.
 *
 * Di komponen, baca lewat useDataDemo() (lib/demo/use-data-demo.ts), jangan panggil localStorage langsung.
 */
import type { DataDemo } from "./contoh";

export const KUNCI_DEMO = "cekcuan:demo";
/** Dikirim di tab yang sama setelah simpan/hapus (event "storage" hanya sampai ke tab lain). */
const EVENT_BERUBAH = "cekcuan:demo-berubah";

let mentahTerakhir: string | null = null;
let dataTerakhir: DataDemo | null = null;

/** Data demo yang tersimpan, atau null kalau belum ada / rusak / versi lama. */
export function bacaDemo(): DataDemo | null {
  let mentah: string | null;
  try {
    mentah = window.localStorage.getItem(KUNCI_DEMO);
  } catch {
    return null; // mis. mode privat yang memblokir storage
  }
  // Hasil yang sama untuk teks yang sama: useSyncExternalStore butuh referensi stabil.
  if (mentah === mentahTerakhir) return dataTerakhir;
  mentahTerakhir = mentah;
  dataTerakhir = uraikan(mentah);
  return dataTerakhir;
}

export function uraikan(mentah: string | null): DataDemo | null {
  if (!mentah) return null;
  try {
    const data = JSON.parse(mentah) as Partial<DataDemo>;
    const cukup =
      data?.versi === 1 &&
      typeof data.usaha === "object" &&
      [data.bahan, data.menu, data.biayaTetap, data.kanal, data.catatan].every(Array.isArray);
    return cukup ? (data as DataDemo) : null;
  } catch {
    return null;
  }
}

/** false kalau browser menolak menyimpan (penuh atau diblokir). */
export function simpanDemo(data: DataDemo): boolean {
  try {
    window.localStorage.setItem(KUNCI_DEMO, JSON.stringify(data));
  } catch {
    return false;
  }
  window.dispatchEvent(new Event(EVENT_BERUBAH));
  return true;
}

export function hapusDemo(): void {
  try {
    window.localStorage.removeItem(KUNCI_DEMO);
  } catch {
    // tidak ada yang bisa dihapus
  }
  window.dispatchEvent(new Event(EVENT_BERUBAH));
}

/** Untuk useSyncExternalStore: dengarkan perubahan dari tab ini dan tab lain. */
export function langgananDemo(ubah: () => void): () => void {
  const dariTabLain = (e: StorageEvent) => {
    if (e.key === null || e.key === KUNCI_DEMO) ubah();
  };
  window.addEventListener(EVENT_BERUBAH, ubah);
  window.addEventListener("storage", dariTabLain);
  return () => {
    window.removeEventListener(EVENT_BERUBAH, ubah);
    window.removeEventListener("storage", dariTabLain);
  };
}
