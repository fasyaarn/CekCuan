"use server";

import { ambilUser } from "@/lib/supabase/sesi";
import { buatClientServer } from "@/lib/supabase/server";

export type HasilPassword = { galat: string } | { berhasil: true } | undefined;

/**
 * Ganti password. Password yang sekarang dicek dulu, supaya orang lain yang memegang HP
 * dengan sesi terbuka tidak bisa mengambil alih akun. Password tidak pernah di-log.
 */
export async function gantiPassword(_sebelumnya: HasilPassword, formData: FormData): Promise<HasilPassword> {
  const lama = String(formData.get("lama") ?? "");
  const baru = String(formData.get("baru") ?? "");

  const user = await ambilUser();
  if (!user?.email) return { galat: "Sesi kamu sudah habis. Masuk lagi, lalu ganti password." };
  if (!lama) return { galat: "Isi password yang sekarang." };
  if (baru.length < 8) return { galat: "Password baru minimal 8 karakter." };
  // Sama dengan aturan daftar di app/masuk/aksi.ts.
  if (!(/[a-z]/.test(baru) && /[A-Z]/.test(baru) && /\d/.test(baru))) {
    return { galat: "Password baru harus ada huruf besar, huruf kecil, dan angka." };
  }
  if (baru === lama) return { galat: "Password baru harus beda dari yang sekarang." };

  const supabase = await buatClientServer();
  const { error: galatCek } = await supabase.auth.signInWithPassword({ email: user.email, password: lama });
  if (galatCek) {
    return {
      galat:
        galatCek.code === "invalid_credentials"
          ? "Password yang sekarang salah. Cek lagi ketikannya."
          : "Belum bisa mengecek password. Coba lagi sebentar.",
    };
  }

  const { error } = await supabase.auth.updateUser({ password: baru });
  if (error) {
    if (error.code === "weak_password") return { galat: "Password baru harus ada huruf besar, huruf kecil, dan angka." };
    if (error.code === "same_password") return { galat: "Password baru harus beda dari yang sekarang." };
    return { galat: "Belum bisa menyimpan password. Coba lagi sebentar." };
  }
  return { berhasil: true };
}
