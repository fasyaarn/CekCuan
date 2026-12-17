"use client";

import { useActionState } from "react";
import { InputPassword, Tombol } from "@/components/ui";
import { gantiPassword, type HasilPassword } from "./aksi";

export function FormPassword() {
  const [hasil, kirim, sedangProses] = useActionState<HasilPassword, FormData>(gantiPassword, undefined);

  return (
    <form action={kirim} className="flex flex-col gap-4">
      <InputPassword label="Password sekarang" name="lama" autoComplete="current-password" required />
      <InputPassword
        label="Password baru"
        name="baru"
        minLength={8}
        autoComplete="new-password"
        required
        petunjuk={<>Minimal 8 karakter, ada huruf besar, huruf kecil, dan angka.</>}
      />
      {hasil && "galat" in hasil && (
        <p role="alert" className="text-sm font-medium text-merah">
          {hasil.galat}
        </p>
      )}
      {hasil && "berhasil" in hasil && (
        <p role="status" className="text-sm font-semibold text-hijau">
          Password baru tersimpan. Pakai password ini saat masuk berikutnya.
        </p>
      )}
      <Tombol type="submit" varian="kedua" penuh disabled={sedangProses}>
        {sedangProses ? "Sebentar..." : "Simpan password baru"}
      </Tombol>
    </form>
  );
}
