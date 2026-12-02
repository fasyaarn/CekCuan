import { cache } from "react";
import { redirect } from "next/navigation";
import { buatClientServer } from "./server";

/**
 * User yang sedang login, atau null.
 * cache(): kalau dipanggil berkali-kali dalam satu request, Supabase cukup ditanya sekali.
 */
export const ambilUser = cache(async () => {
  const supabase = await buatClientServer();
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims) return null;
  return { id: data.claims.sub, email: data.claims.email as string | undefined };
});

/** Panggil di awal setiap halaman /app. Belum login → dilempar ke /masuk. */
export async function wajibMasuk() {
  const user = await ambilUser();
  if (!user) redirect("/masuk");
  return user;
}