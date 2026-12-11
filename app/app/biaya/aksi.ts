"use server";

import { redirect } from "next/navigation";
import { hitungBiayaTersembunyi } from "@/lib/pricing";
import { keBiayaTetap, keRincian, periksaSemua, type Galat, type Jawaban } from "@/lib/biaya/jawaban";
import { buatClientServer } from "@/lib/supabase/server";
import { wajibMasuk } from "@/lib/supabase/sesi";
import { pastikanUsaha } from "@/lib/supabase/usaha";

export type HasilSimpan = { galat: string; galatKolom?: Galat } | undefined;

export async function simpanBiaya(jawaban: Jawaban): Promise<HasilSimpan> {
  const user = await wajibMasuk();

  // Dicek lagi di server: isian dari browser tidak boleh langsung dipercaya.
  const galatKolom = periksaSemua(jawaban);
  if (Object.keys(galatKolom).length > 0) {
    return { galat: "Ada isian yang belum benar. Kembali ke langkah yang ditandai merah.", galatKolom };
  }
  const daftar = keBiayaTetap(jawaban);
  try {
    hitungBiayaTersembunyi(daftar); // lempar RangeError kalau ada angka yang tidak masuk akal
  } catch {
    return { galat: "Ada angka yang tidak masuk akal. Cek lagi isian kamu." };
  }

  try {
    const supabase = await buatClientServer();
    const usahaId = await pastikanUsaha(supabase, user.id);

    const lama = await supabase.from("biaya_tetap").select("id").eq("usaha_id", usahaId);
    if (lama.error) throw lama.error;

    // Simpan yang baru dulu, baru hapus yang lama: kalau gagal di tengah, data lama tidak hilang.
    if (daftar.length > 0) {
      const { error } = await supabase
        .from("biaya_tetap")
        .insert(daftar.map((b) => ({ usaha_id: usahaId, jenis: b.jenis, rincian: keRincian(b) })));
      if (error) throw error;
    }
    const idLama = lama.data.map((b) => b.id);
    if (idLama.length > 0) {
      const { error } = await supabase.from("biaya_tetap").delete().in("id", idLama);
      if (error) throw error;
    }
  } catch (e) {
    console.error("simpanBiaya gagal", e);
    return { galat: "Biaya belum tersimpan. Cek koneksi internet kamu, lalu coba lagi." };
  }

  redirect("/app");
}
