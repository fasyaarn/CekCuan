"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { adaGalat, menuPemakai, periksaBahan, periksaMenu } from "@/lib/demo/ubah";
import { ambilMenuDanBahan } from "@/lib/supabase/menu";
import { buatClientServer } from "@/lib/supabase/server";
import { wajibMasuk } from "@/lib/supabase/sesi";
import { pastikanUsaha } from "@/lib/supabase/usaha";
import type { Bahan, Menu } from "@/lib/types";

// Semua aksi mengembalikan teks galat kalau gagal. Kalau berhasil, pindah ke daftar menu
// (kecuali simpan bahan: layarnya yang menentukan lanjut ke mana).

const KE_DAFTAR = "/app/menu";
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const MUAT_ULANG = "Ada isian yang tidak terbaca. Muat ulang halaman, lalu coba lagi.";

// Isian dari browser tidak boleh langsung dipercaya: bentuknya dicek dulu di server.
function bahanSah(b: Bahan): boolean {
  return (
    typeof b === "object" &&
    b !== null &&
    typeof b.id === "string" &&
    UUID.test(b.id) &&
    typeof b.nama === "string" &&
    ["gram", "ml", "pcs"].includes(b.satuan) &&
    Number.isInteger(b.hargaBeli) &&
    b.hargaBeli >= 0 &&
    Number.isFinite(b.isiBeli) &&
    b.isiBeli > 0
  );
}

function menuSah(m: Menu): boolean {
  if (typeof m !== "object" || m === null || typeof m.id !== "string" || !UUID.test(m.id)) return false;
  if (typeof m.nama !== "string" || !Array.isArray(m.resep)) return false;
  const ids = m.resep.map((r) => r?.bahanId);
  return (
    m.resep.every((r) => typeof r === "object" && r !== null && typeof r.bahanId === "string" && UUID.test(r.bahanId) && Number.isFinite(r.takaran) && r.takaran > 0) &&
    new Set(ids).size === ids.length
  );
}

async function simpanBahanSaja(bahan: Bahan): Promise<string | void> {
  const user = await wajibMasuk();
  if (!bahanSah(bahan)) return MUAT_ULANG;
  try {
    const supabase = await buatClientServer();
    const usahaId = await pastikanUsaha(supabase, user.id);
    const { bahan: daftar } = await ambilMenuDanBahan(supabase);

    const galat = periksaBahan(bahan, { bahan: daftar }, bahan.id);
    if (adaGalat(galat)) return Object.values(galat).find(Boolean);

    const baris = { nama: bahan.nama.trim(), satuan: bahan.satuan, harga_beli: bahan.hargaBeli, isi_beli: bahan.isiBeli };
    // id bahan dibuat di browser (supaya langsung bisa masuk resep). RLS menjaga: bahan
    // milik usaha lain tidak terlihat, jadi tidak bisa diubah lewat id-nya.
    const { error } = daftar.some((b) => b.id === bahan.id)
      ? await supabase.from("bahan").update(baris).eq("id", bahan.id)
      : await supabase.from("bahan").insert({ id: bahan.id, usaha_id: usahaId, ...baris });
    if (error) throw error;
  } catch (e) {
    console.error("simpanBahan gagal", e);
    return "Bahan belum tersimpan. Cek koneksi internet kamu, lalu coba lagi.";
  }
}

/** Dari form menu: simpan bahan baru, tetap di layar menu. */
export async function simpanBahan(bahan: Bahan): Promise<string | void> {
  return simpanBahanSaja(bahan);
}

/** Dari halaman bahan dan simulasi: simpan, lalu muat ulang data supaya semua layar memakai harga baru. */
export async function simpanBahanLaluSegarkan(bahan: Bahan): Promise<string | void> {
  const galat = await simpanBahanSaja(bahan);
  if (galat) return galat;
  refresh();
}

export async function hapusBahan(id: string): Promise<string | void> {
  await wajibMasuk();
  if (typeof id !== "string" || !UUID.test(id)) return MUAT_ULANG;
  try {
    const supabase = await buatClientServer();
    const { menu } = await ambilMenuDanBahan(supabase);
    if (menuPemakai({ menu }, id).length > 0) {
      return "Bahan ini masih dipakai di resep. Keluarkan dulu dari menu yang memakainya.";
    }
    // Database juga menolak (item_resep on delete restrict), jaga-jaga kalau resep baru ditambah di tab lain.
    const { error } = await supabase.from("bahan").delete().eq("id", id);
    if (error) throw error;
  } catch (e) {
    console.error("hapusBahan gagal", e);
    return "Bahan belum terhapus. Cek koneksi internet kamu, lalu coba lagi.";
  }
  redirect(KE_DAFTAR);
}

export async function simpanMenu(menu: Menu): Promise<string | void> {
  const user = await wajibMasuk();
  if (!menuSah(menu)) return MUAT_ULANG;
  try {
    const supabase = await buatClientServer();
    const usahaId = await pastikanUsaha(supabase, user.id);
    const { menu: daftarMenu, bahan } = await ambilMenuDanBahan(supabase);

    const galat = periksaMenu(menu, { menu: daftarMenu }, menu.id);
    if (adaGalat(galat)) return galat.nama ?? galat.resep ?? "Isi takaran untuk tiap bahan.";
    if (!menu.resep.every((r) => bahan.some((b) => b.id === r.bahanId))) {
      return "Ada bahan yang sudah dihapus. Muat ulang halaman, lalu coba lagi.";
    }

    const nama = menu.nama.trim();
    const { error } = daftarMenu.some((m) => m.id === menu.id)
      ? await supabase.from("menu").update({ nama }).eq("id", menu.id)
      : await supabase.from("menu").insert({ id: menu.id, usaha_id: usahaId, nama });
    if (error) throw error;

    // Resep: simpan yang baru dulu, baru buang bahan yang dikeluarkan.
    // Kalau gagal di tengah, resep tidak pernah kosong. Harga terpasang tidak disentuh (bagian F6).
    const resep = await supabase.from("item_resep").upsert(
      menu.resep.map((r) => ({ menu_id: menu.id, bahan_id: r.bahanId, takaran: r.takaran })),
      { onConflict: "menu_id,bahan_id" },
    );
    if (resep.error) throw resep.error;
    const buang = await supabase
      .from("item_resep")
      .delete()
      .eq("menu_id", menu.id)
      .not("bahan_id", "in", `(${menu.resep.map((r) => r.bahanId).join(",")})`);
    if (buang.error) throw buang.error;
  } catch (e) {
    console.error("simpanMenu gagal", e);
    return "Menu belum tersimpan. Cek koneksi internet kamu, lalu coba lagi.";
  }
  redirect(KE_DAFTAR);
}

export async function hapusMenu(id: string): Promise<string | void> {
  await wajibMasuk();
  if (typeof id !== "string" || !UUID.test(id)) return MUAT_ULANG;
  try {
    const supabase = await buatClientServer();
    // Resep, harga terpasang, dan catatan jualan menu ini ikut terhapus (on delete cascade).
    const { error } = await supabase.from("menu").delete().eq("id", id);
    if (error) throw error;
  } catch (e) {
    console.error("hapusMenu gagal", e);
    return "Menu belum terhapus. Cek koneksi internet kamu, lalu coba lagi.";
  }
  redirect(KE_DAFTAR);
}
