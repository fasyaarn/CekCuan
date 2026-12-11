import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { connection } from "next/server";
import type { Database } from "./database.types";

export async function buatClientServer() {
  // Supabase memakai Date.now() untuk mengecek masa berlaku token login.
  // Dengan Cache Components, Next.js mencoba merender duluan bagian yang hanya
  // membaca cookie, lalu protes karena Date.now(). connection() menahan semua
  // kode Supabase sampai ada request sungguhan.
  await connection();
  const cookieStore = await cookies();

  return createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // Server Component tidak boleh mengubah cookie.
            // Tidak apa-apa: proxy.ts yang menyegarkan sesi login.
          }
        },
      },
    },
  );
}