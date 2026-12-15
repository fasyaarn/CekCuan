import type { Kanal } from "../types";
import { dariBarisKanal } from "../kanal/form";
import type { buatClientServer } from "./server";

type Client = Awaited<ReturnType<typeof buatClientServer>>;

/**
 * Kanal dan target untung milik usaha user yang login.
 * usahaId null = akun belum punya usaha (belum pernah menyimpan apa pun).
 */
export async function ambilProfilKanal(
  supabase: Client,
): Promise<{ usahaId: string | null; targetUntung: number; kanal: Kanal[] }> {
  const usaha = await supabase.from("usaha").select("id, target_untung_per_porsi").maybeSingle();
  if (usaha.error) throw usaha.error;
  if (!usaha.data) return { usahaId: null, targetUntung: 0, kanal: [] };

  const { data, error } = await supabase
    .from("kanal")
    .select("id, nama, komisi_persen, pajak_persen, biaya_tetap_per_transaksi, kemasan")
    .eq("usaha_id", usaha.data.id)
    .order("nama");
  if (error) throw error;

  return {
    usahaId: usaha.data.id,
    targetUntung: usaha.data.target_untung_per_porsi,
    kanal: data.map(dariBarisKanal),
  };
}
