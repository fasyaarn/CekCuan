"use server";

import { refresh } from "next/cache";
import type { Bahan } from "@/lib/types";
import { simpanBahan } from "../menu/aksi";

/** Simpan harga bahan dari simulasi. Login dan isiannya dicek di simpanBahan. */
export async function gantiHargaBahan(bahan: Bahan): Promise<string | void> {
  const galat = await simpanBahan(bahan);
  if (galat) return galat;
  // Muat ulang data halaman supaya simulasi berikutnya mulai dari harga baru.
  refresh();
}
