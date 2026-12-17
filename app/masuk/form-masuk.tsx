"use client";

import { useActionState, useState } from "react";
import { InputPassword, InputTeks, Tombol } from "@/components/ui";
import { aksiAuth, type HasilAuth } from "./aksi";

type Mode = "masuk" | "daftar";

export function FormMasuk() {
  const [mode, setMode] = useState<Mode>("masuk");
  // key={mode}: ganti mode = form dibuat ulang, jadi pesan galat mode lain ikut hilang.
  return (
    <IsiForm key={mode} mode={mode} gantiMode={() => setMode(mode === "masuk" ? "daftar" : "masuk")} />
  );
}

function IsiForm({ mode, gantiMode }: { mode: Mode; gantiMode: () => void }) {
  const [hasil, kirim, sedangProses] = useActionState<HasilAuth, FormData>(aksiAuth, undefined);
  const daftar = mode === "daftar";

  return (
    <form action={kirim} className="flex flex-col gap-4">
      <input type="hidden" name="mode" value={mode} />

      <InputTeks
        label="Email"
        name="email"
        type="email"
        inputMode="email"
        autoComplete="email"
        // Setelah galat, React mengosongkan form; email diisi lagi dari hasil aksi.
        defaultValue={hasil?.email}
        required
      />
      <InputPassword
        label="Password"
        name="password"
        minLength={8}
        required
        autoComplete={daftar ? "new-password" : "current-password"}
        petunjuk={daftar ? <>Minimal 8 karakter, ada huruf besar, huruf kecil, dan angka.</> : undefined}
      />

      {hasil?.galat && (
        <p role="alert" className="text-sm font-medium text-merah">
          {hasil.galat}
        </p>
      )}

      <Tombol type="submit" penuh disabled={sedangProses}>
        {sedangProses ? "Sebentar..." : daftar ? "Daftar" : "Masuk"}
      </Tombol>
      <Tombol varian="hantu" penuh onClick={gantiMode} disabled={sedangProses}>
        {daftar ? "Sudah punya akun? Masuk" : "Belum punya akun? Daftar"}
      </Tombol>
    </form>
  );
}
