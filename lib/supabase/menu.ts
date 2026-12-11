import type { Bahan, Menu, Satuan } from "../types";
import type { buatClientServer } from "./server";
import { ambilUsahaId } from "./usaha";

type Client = Awaited<ReturnType<typeof buatClientServer>>;

export interface BarisBahan {
  id: string;
  nama: string;
  satuan: string;
  harga_beli: number;
  isi_beli: number;
}

export interface BarisMenu {
  id: string;
  nama: string;
  item_resep: { bahan_id: string; takaran: number }[];
  harga_terpasang: { kanal_id: string; harga: number }[];
}

export function dariBarisBahan(b: BarisBahan): Bahan {
  return {
    id: b.id,
    nama: b.nama,
    satuan: b.satuan as Satuan, // dijaga check constraint di database
    hargaBeli: b.harga_beli,
    isiBeli: Number(b.isi_beli),
  };
}

export function dariBarisMenu(m: BarisMenu): Menu {
  const menu: Menu = {
    id: m.id,
    nama: m.nama,
    resep: m.item_resep.map((r) => ({ bahanId: r.bahan_id, takaran: Number(r.takaran) })),
  };
  if (m.harga_terpasang.length > 0) {
    menu.hargaTerpasang = Object.fromEntries(m.harga_terpasang.map((h) => [h.kanal_id, h.harga]));
  }
  return menu;
}

/**
 * Menu (beserta resep dan harga terpasang) dan bahan belanja milik usaha user yang login.
 * usahaId null = akun belum punya usaha (belum pernah menyimpan apa pun).
 */
export async function ambilMenuDanBahan(
  supabase: Client,
): Promise<{ usahaId: string | null; menu: Menu[]; bahan: Bahan[] }> {
  const usahaId = await ambilUsahaId(supabase);
  if (!usahaId) return { usahaId: null, menu: [], bahan: [] };

  const [bahan, menu] = await Promise.all([
    supabase.from("bahan").select("id, nama, satuan, harga_beli, isi_beli").eq("usaha_id", usahaId).order("nama"),
    supabase
      .from("menu")
      .select("id, nama, item_resep(bahan_id, takaran), harga_terpasang(kanal_id, harga)")
      .eq("usaha_id", usahaId)
      .order("nama"),
  ]);
  if (bahan.error) throw bahan.error;
  if (menu.error) throw menu.error;

  return { usahaId, bahan: bahan.data.map(dariBarisBahan), menu: menu.data.map(dariBarisMenu) };
}
