"use server";

import { redirect } from "next/navigation";
import { keBarisKanal, keKanal, periksaProfil, rencanaSimpan, type Galat, type IsianProfil } from "@/lib/kanal/form";
import { buatClientServer } from "@/lib/supabase/server";
import { wajibMasuk } from "@/lib/supabase/sesi";
import { pastikanUsaha } from "@/lib/supabase/usaha";

export type HasilSimpanKanal = { galat: string; galatKolom?: Galat } | undefined;

export async function simpanKanal(isian: IsianProfil): Promise<HasilSimpanKanal> {
  const user = await wajibMasuk();

  // Dicek lagi di server: isian dari browser tidak boleh langsung dipercaya.
  const galatKolom = periksaProfil(isian);
  if (Object.keys(galatKolom).length > 0) {
    return { galat: "Ada isian yang belum benar. Perbaiki kolom yang ditandai merah.", galatKolom };
  }
  const kanal = isian.kanal.map(keKanal);

  try {
    const supabase = await buatClientServer();
    const usahaId = await pastikanUsaha(supabase, user.id);

    const target = await supabase
      .from("usaha")
      .update({ target_untung_per_porsi: isian.targetUntung! })
      .eq("id", usahaId);
    if (target.error) throw target.error;

    // id kanal yang sah dibaca dari database, bukan dari browser.
    const lama = await supabase.from("kanal").select("id").eq("usaha_id", usahaId);
    if (lama.error) throw lama.error;
    const { ubah, tambah, hapus } = rencanaSimpan(kanal, lama.data.map((k) => k.id));

    // Ubah dan tambah dulu, hapus terakhir: kalau gagal di tengah, tidak ada kanal yang hilang.
    if (ubah.length > 0) {
      const { error } = await supabase
        .from("kanal")
        .upsert(ubah.map((k) => ({ id: k.id, usaha_id: usahaId, ...keBarisKanal(k) })));
      if (error) throw error;
    }
    if (tambah.length > 0) {
      const { error } = await supabase
        .from("kanal")
        .insert(tambah.map((k) => ({ usaha_id: usahaId, ...keBarisKanal(k) })));
      if (error) throw error;
    }
    if (hapus.length > 0) {
      // Harga terpasang dan catatan jualan kanal ini ikut terhapus (on delete cascade).
      const { error } = await supabase.from("kanal").delete().in("id", hapus);
      if (error) throw error;
    }
  } catch (e) {
    console.error("simpanKanal gagal", e);
    return { galat: "Kanal belum tersimpan. Cek koneksi internet kamu, lalu coba lagi." };
  }

  redirect("/app");
}
