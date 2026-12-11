"use server";

import { refresh } from "next/cache";
import { periksaHarga, rencanaSimpanHarga, type IsianHarga } from "@/lib/harga/form";
import { buatClientServer } from "@/lib/supabase/server";
import { wajibMasuk } from "@/lib/supabase/sesi";

export type HasilSimpanHarga = { galat: string; galatKolom?: Record<string, string> } | { berhasil: true };

export async function simpanHarga(menuId: string, isian: IsianHarga): Promise<HasilSimpanHarga> {
  await wajibMasuk();

  // Dicek lagi di server: isian dari browser tidak boleh langsung dipercaya.
  const galatKolom = periksaHarga(isian);
  if (Object.keys(galatKolom).length > 0) {
    return { galat: "Ada harga yang belum benar. Perbaiki kolom yang ditandai merah.", galatKolom };
  }

  try {
    const supabase = await buatClientServer();

    // RLS hanya mengembalikan menu dan kanal milik user sendiri.
    const menu = await supabase.from("menu").select("id, usaha_id").eq("id", menuId).maybeSingle();
    if (menu.error) throw menu.error;
    if (!menu.data) return { galat: "Menu ini tidak ditemukan. Muat ulang halaman, lalu coba lagi." };

    const kanal = await supabase.from("kanal").select("id").eq("usaha_id", menu.data.usaha_id);
    if (kanal.error) throw kanal.error;
    const { simpan, hapus } = rencanaSimpanHarga(isian, kanal.data.map((k) => k.id));

    if (simpan.length > 0) {
      const { error } = await supabase
        .from("harga_terpasang")
        .upsert(simpan.map((h) => ({ menu_id: menuId, kanal_id: h.kanalId, harga: h.harga })));
      if (error) throw error;
    }
    if (hapus.length > 0) {
      const { error } = await supabase
        .from("harga_terpasang")
        .delete()
        .eq("menu_id", menuId)
        .in("kanal_id", hapus);
      if (error) throw error;
    }
  } catch (e) {
    console.error("simpanHarga gagal", e);
    return { galat: "Harga belum tersimpan. Cek koneksi internet kamu, lalu coba lagi." };
  }

  // Muat ulang data halaman supaya status dan ringkasan ikut berubah.
  refresh();
  return { berhasil: true };
}
