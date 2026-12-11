"use client";

import { useSyncExternalStore } from "react";
import type { DataDemo } from "./contoh";
import { bacaDemo, langgananDemo } from "./penyimpanan";

/**
 * Data demo dari localStorage, ikut berubah setelah simpanDemo()/hapusDemo().
 * - undefined: belum dibaca (render di server / sebelum hidrasi)
 * - null: belum ada data, pengunjung perlu memilih contoh
 */
export function useDataDemo(): DataDemo | null | undefined {
  return useSyncExternalStore(langgananDemo, bacaDemo, () => undefined);
}
