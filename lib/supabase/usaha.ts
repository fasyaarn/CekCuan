import type { buatClientServer } from "./server";

type Client = Awaited<ReturnType<typeof buatClientServer>>;

/** id usaha milik user yang login, atau null kalau belum ada. RLS memastikan hanya usaha sendiri yang terbaca. */
export async function ambilUsahaId(supabase: Client): Promise<string | null> {
  const { data, error } = await supabase.from("usaha").select("id").maybeSingle();
  if (error) throw error;
  return data?.id ?? null;
}

export async function pastikanUsaha(supabase: Client, userId: string): Promise<string> {
  const ada = await ambilUsahaId(supabase);
  if (ada) return ada;

  const slug = `usaha-${userId.replace(/-/g, "").slice(0, 12)}`;

  const { error } = await supabase
    .from("usaha")
    .upsert({ nama: "Usaha saya", slug }, { onConflict: "pemilik_id", ignoreDuplicates: true });
  if (error) throw error;

  const id = await ambilUsahaId(supabase);
  if (!id) throw new Error("Usaha gagal dibuat");
  return id;
}
