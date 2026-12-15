import type { Satuan } from "@/lib/types";

// File biasa (bukan "use client"), supaya bisa dipakai komponen server maupun client.
export const namaSatuan: Record<Satuan, string> = { gram: "gram", ml: "ml", pcs: "buah" };
export const singkatanSatuan: Record<Satuan, string> = { gram: "g", ml: "ml", pcs: "buah" };
