"use server";

import { refresh } from "next/cache";
import { periksaCatatan, type ItemCatatan } from "@/lib/demo/catatan";
import { buatClientServer } from "@/lib/supabase/server";
import { wajibMasuk } from "@/lib/supabase/sesi";
import { ambilUsahaId } from "@/lib/supabase/usaha";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const MUAT_ULANG = "Ada isian yang tidak terbaca. Muat ulang halaman, lalu coba lagi.";
const SEHARI = 24 * 60 * 60 * 1000;

const kunci = (menuId: string, kanalId: string) => `${menuId}|${kanalId}`;

// Isian dari browser tidak boleh langsung dipercaya: bentuknya dicek dulu di server.
function itemsSah(items: ItemCatatan[]): boolean {
  return (
    Array.isArray(items) &&
    items.every(
      (i) =>
        typeof i === "object" &&
        i !== null &&
        typeof i.menuId === "string" &&
        UUID.test(i.menuId) &&
        typeof i.kanalId === "string" &&
        UUID.test(i.kanalId) &&
        Number.isInteger(i.jumlah) &&
        i.jumlah > 0,
    ) &&
    new Set(items.map((i) => kunci(i.menuId, i.kanalId))).size === items.length
  );
}

/** Ganti catatan satu tanggal. Items kosong = catatan tanggal itu dihapus. Teks galat kalau gagal. */
export async function simpanCatatan(tanggal: string, items: ItemCatatan[]): Promise<string | void> {
  await wajibMasuk();
  if (typeof tanggal !== "string" || !itemsSah(items)) return MUAT_ULANG;
  // Server memakai UTC, sedangkan di Indonesia bisa sudah besok: beri kelonggaran satu hari.
  const galat = periksaCatatan(tanggal, items, new Date(Date.now() + SEHARI).toISOString().slice(0, 10));
  if (galat) return galat;

  try {
    const supabase = await buatClientServer();
    const usahaId = await ambilUsahaId(supabase);
    if (!usahaId) return MUAT_ULANG;

    if (items.length === 0) {
      // item_jualan ikut terhapus (on delete cascade).
      const { error } = await supabase.from("catatan_jualan").delete().eq("usaha_id", usahaId).eq("tanggal", tanggal);
      if (error) throw error;
    } else {
      // RLS hanya mengembalikan menu dan kanal milik user sendiri.
      const [menu, kanal] = await Promise.all([
        supabase.from("menu").select("id").eq("usaha_id", usahaId),
        supabase.from("kanal").select("id").eq("usaha_id", usahaId),
      ]);
      if (menu.error) throw menu.error;
      if (kanal.error) throw kanal.error;
      const idMenu = new Set(menu.data.map((m) => m.id));
      const idKanal = new Set(kanal.data.map((k) => k.id));
      if (!items.every((i) => idMenu.has(i.menuId) && idKanal.has(i.kanalId))) {
        return "Ada menu atau kanal yang sudah dihapus. Muat ulang halaman, lalu coba lagi.";
      }

      const catatan = await supabase
        .from("catatan_jualan")
        .upsert({ usaha_id: usahaId, tanggal }, { onConflict: "usaha_id,tanggal" })
        .select("id")
        .single();
      if (catatan.error) throw catatan.error;
      const lama = await supabase.from("item_jualan").select("menu_id, kanal_id").eq("catatan_id", catatan.data.id);
      if (lama.error) throw lama.error;

      // Porsi yang dikosongkan ditulis 0, bukan dihapus, supaya seluruh isi catatan berganti dalam
      // satu perintah: tersimpan semua atau tidak sama sekali.
      const baru = new Set(items.map((i) => kunci(i.menuId, i.kanalId)));
      const { error } = await supabase.from("item_jualan").upsert(
        [
          ...items.map((i) => ({ menu_id: i.menuId, kanal_id: i.kanalId, jumlah: i.jumlah })),
          ...lama.data.filter((l) => !baru.has(kunci(l.menu_id, l.kanal_id))).map((l) => ({ ...l, jumlah: 0 })),
        ].map((b) => ({ ...b, catatan_id: catatan.data.id })),
        { onConflict: "catatan_id,menu_id,kanal_id" },
      );
      if (error) throw error;
    }
  } catch (e) {
    console.error("simpanCatatan gagal", e);
    return "Catatan belum tersimpan. Cek koneksi internet kamu, lalu coba lagi.";
  }

  // Muat ulang data halaman supaya daftar catatan sebelumnya ikut berubah.
  refresh();
}
