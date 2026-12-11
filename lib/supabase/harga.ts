import type { DataRingkasan } from "../demo/ringkasan";
import type { Bahan, Menu, Satuan } from "../types";
import { ambilBiayaTetap } from "./biaya";
import { ambilProfilKanal } from "./kanal";
import type { buatClientServer } from "./server";

type Client = Awaited<ReturnType<typeof buatClientServer>>;

const SATUAN: readonly Satuan[] = ["gram", "ml", "pcs"];

/**
 * Semua data untuk halaman harga per kanal (F6), milik usaha user yang login.
 * Bentuknya sama dengan data demo, jadi bisa langsung masuk ringkasUsaha().
 */
export async function ambilDataHarga(supabase: Client): Promise<DataRingkasan & { adaUsaha: boolean }> {
  const [profil, biayaTetap] = await Promise.all([ambilProfilKanal(supabase), ambilBiayaTetap(supabase)]);
  const kosong = { usaha: { targetUntungPerPorsi: profil.targetUntung }, bahan: [], menu: [], biayaTetap, kanal: profil.kanal };
  if (!profil.usahaId) return { ...kosong, adaUsaha: false };

  const [bahan, menu] = await Promise.all([
    supabase.from("bahan").select("id, nama, satuan, harga_beli, isi_beli").eq("usaha_id", profil.usahaId),
    supabase
      .from("menu")
      .select("id, nama, item_resep(bahan_id, takaran), harga_terpasang(kanal_id, harga)")
      .eq("usaha_id", profil.usahaId)
      .order("nama"),
  ]);
  if (bahan.error) throw bahan.error;
  if (menu.error) throw menu.error;

  return {
    ...kosong,
    adaUsaha: true,
    bahan: bahan.data.map(
      (b): Bahan => ({
        id: b.id,
        nama: b.nama,
        // Database sudah membatasi satuan; "pcs" hanya jaring pengaman.
        satuan: SATUAN.includes(b.satuan as Satuan) ? (b.satuan as Satuan) : "pcs",
        hargaBeli: b.harga_beli,
        isiBeli: Number(b.isi_beli),
      }),
    ),
    menu: menu.data.map(
      (m): Menu => ({
        id: m.id,
        nama: m.nama,
        resep: m.item_resep.map((r) => ({ bahanId: r.bahan_id, takaran: Number(r.takaran) })),
        hargaTerpasang: Object.fromEntries(m.harga_terpasang.map((h) => [h.kanal_id, h.harga])),
      }),
    ),
  };
}
