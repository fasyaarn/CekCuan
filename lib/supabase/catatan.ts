import type { CatatanJualan } from "../types";
import type { buatClientServer } from "./server";

type Client = Awaited<ReturnType<typeof buatClientServer>>;

export interface BarisCatatan {
  id: string;
  tanggal: string;
  item_jualan: { menu_id: string; kanal_id: string; jumlah: number }[];
}

/**
 * Jumlah 0 = porsi yang dibatalkan saat catatan diubah (lihat simpanCatatan di app/app/catat/aksi.ts).
 * Catatan yang isinya habis, mis. karena menunya dihapus, dianggap tidak ada.
 */
export function dariBarisCatatan(baris: BarisCatatan[]): CatatanJualan[] {
  return baris
    .map((c) => ({
      id: c.id,
      tanggal: c.tanggal,
      items: c.item_jualan
        .filter((i) => i.jumlah > 0)
        .map((i) => ({ menuId: i.menu_id, kanalId: i.kanal_id, jumlah: i.jumlah })),
    }))
    .filter((c) => c.items.length > 0);
}

/**
 * Semua catatan jualan milik user yang login (dijaga RLS), terbaru dulu.
 * shortcut: dimuat sekaligus supaya ganti tanggal tidak menunggu jaringan. Supabase membatasi
 * 1.000 baris (hampir 3 tahun catatan harian); setelah itu perlu dimuat per tanggal.
 */
export async function ambilCatatan(supabase: Client): Promise<CatatanJualan[]> {
  const { data, error } = await supabase
    .from("catatan_jualan")
    .select("id, tanggal, item_jualan(menu_id, kanal_id, jumlah)")
    .order("tanggal", { ascending: false });
  if (error) throw error;
  return dariBarisCatatan(data);
}
