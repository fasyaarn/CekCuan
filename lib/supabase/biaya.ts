import type { BiayaTetap } from "../types";
import { dariBaris } from "../biaya/jawaban";
import type { buatClientServer } from "./server";
import { ambilUsahaId } from "./usaha";

type Client = Awaited<ReturnType<typeof buatClientServer>>;

/** Biaya tersembunyi milik usaha user yang login. */
export async function ambilBiayaTetap(supabase: Client): Promise<BiayaTetap[]> {
  const usahaId = await ambilUsahaId(supabase);
  if (!usahaId) return [];
  const { data, error } = await supabase.from("biaya_tetap").select("id, jenis, rincian").eq("usaha_id", usahaId);
  if (error) throw error;
  return dariBaris(data);
}
