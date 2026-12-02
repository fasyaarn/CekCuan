import { Suspense } from "react";
import { Kartu, KerangkaHalaman, Tombol } from "@/components/ui";
import { wajibMasuk } from "@/lib/supabase/sesi";
import { keluar } from "./aksi";

export const metadata = { title: "Beranda" };

// Kerangka halaman langsung tampil. Bagian yang membaca sesi login (cookie)
// ada di dalam <Suspense>, sesuai aturan Cache Components di next.config.ts.
export default function BerandaApp() {
  return (
    <KerangkaHalaman judul="Beranda">
      <Suspense fallback={<Kartu judul="Memuat akun kamu..." />}>
        <IsiBeranda />
      </Suspense>
    </KerangkaHalaman>
  );
}

async function IsiBeranda() {
  const user = await wajibMasuk();

  return (
    <Kartu
      judul="Akun kamu sudah siap"
      keterangan={`Masuk sebagai ${user.email ?? "pengguna"}. Menu, biaya, dan harga per kanal akan muncul di sini.`}
    >
      <form action={keluar}>
        <Tombol type="submit" varian="kedua" penuh>
          Keluar
        </Tombol>
      </form>
    </Kartu>
  );
}
