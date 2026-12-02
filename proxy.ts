import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

// Jalan sebelum setiap request ke /app dan /masuk: menyegarkan sesi login
// yang hampir kedaluwarsa dan menyimpan cookie barunya.
export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // Jangan taruh kode lain di antara createServerClient dan baris ini.
  await supabase.auth.getClaims();

  return response;
}

// Hanya area aplikasi dan halaman masuk. Landing, etalase, dan demo
// tidak perlu login, jadi tidak ikut diperlambat.
export const config = {
  matcher: ["/app/:path*", "/masuk"],
};