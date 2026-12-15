"use server";

import { refresh } from "next/cache";
import { periksaEtalase, rapikanWa, type IsianEtalase } from "@/lib/etalase/form";
import { buatClientServer } from "@/lib/supabase/server";
import { wajibMasuk } from "@/lib/supabase/sesi";
import { pastikanUsaha } from "@/lib/supabase/usaha";

export type HasilEtalase =
  | { berhasil: true }
  | { galat: string; galatKolom?: Partial<Record<keyof IsianEtalase, string>> };

export async function simpanEtalase(isian: IsianEtalase): Promise<HasilEtalase> {
  const user = await wajibMasuk();

  const galatKolom = periksaEtalase(isian);
  if (Object.keys(galatKolom).length > 0) {
    return { galat: "Ada isian yang belum benar. Perbaiki kolom yang ditandai merah.", galatKolom };
  }

  const gagal = { galat: "Etalase belum tersimpan. Cek koneksi internet kamu, lalu coba lagi." };
  try {
    const supabase = await buatClientServer();
    const usahaId = await pastikanUsaha(supabase, user.id);

    // Kanal harus milik usaha ini; id dari browser tidak langsung dipercaya.
    if (isian.kanalId) {
      const kanal = await supabase.from("kanal").select("id").eq("id", isian.kanalId).eq("usaha_id", usahaId);
      if (kanal.error) throw kanal.error;
      if (kanal.data.length === 0) return { galat: "Kanal itu sudah tidak ada. Muat ulang halaman, lalu pilih lagi." };
    }

    const { error } = await supabase
      .from("usaha")
      .update({
        nama: isian.nama.trim(),
        slug: isian.slug,
        nomor_wa: rapikanWa(isian.nomorWa),
        kanal_etalase_id: isian.kanalId || null,
      })
      .eq("id", usahaId);
    if (error?.code === "23505") {
      const slug = "Alamat ini sudah dipakai toko lain. Coba tambahkan nama daerah atau angka.";
      return { galat: slug, galatKolom: { slug } };
    }
    if (error) throw error;
  } catch (e) {
    console.error("simpanEtalase gagal", e);
    return gagal;
  }

  refresh();
  return { berhasil: true };
}
