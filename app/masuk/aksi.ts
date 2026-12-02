"use server";

import { redirect } from "next/navigation";
import { buatClientServer } from "@/lib/supabase/server";

/** Hasil aksi yang gagal. Email dikembalikan supaya kolomnya tidak kosong lagi. */
export type HasilAuth = { galat: string; email: string } | undefined;

export async function aksiAuth(_sebelumnya: HasilAuth, formData: FormData): Promise<HasilAuth> {
  const mode = formData.get("mode") === "daftar" ? "daftar" : "masuk";
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const gagal = (galat: string): HasilAuth => ({ galat, email });

  // Dicek lagi di server: validasi di browser bisa dilewati orang iseng.
  // Password tidak pernah di-log.
  if (!email) return gagal("Isi email kamu.");
  if (password.length < 8) return gagal("Password minimal 8 karakter.");
  // Sama dengan aturan password di Supabase Auth; dicek di sini juga supaya
  // pesannya tetap jelas kalau setelan Supabase berubah.
  if (mode === "daftar" && !(/[a-z]/.test(password) && /[A-Z]/.test(password) && /\d/.test(password))) {
    return gagal("Password harus ada huruf besar, huruf kecil, dan angka.");
  }

  const supabase = await buatClientServer();

  if (mode === "masuk") {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      return gagal(
        error.code === "invalid_credentials"
          ? "Email atau password salah. Cek lagi, atau pilih Daftar kalau belum punya akun."
          : "Belum bisa masuk. Coba lagi sebentar.",
      );
    }
  } else {
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) {
      if (error.code === "user_already_exists") return gagal("Email ini sudah terdaftar. Pilih Masuk.");
      if (error.code === "weak_password") return gagal("Password harus ada huruf besar, huruf kecil, dan angka.");
      if (error.code === "email_address_invalid") return gagal("Tulis email dengan benar, mis. nama@gmail.com.");
      return gagal("Belum bisa mendaftar. Coba lagi sebentar.");
    }
    // Jaga-jaga kalau "Confirm email" di Supabase dinyalakan lagi: akun dibuat tapi belum bisa dipakai.
    if (!data.session) return gagal("Akun dibuat. Buka email kamu dan klik link konfirmasi, lalu masuk.");
  }

  redirect("/app");
}
