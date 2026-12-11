import Link from "next/link";
import { Suspense } from "react";
import { Kartu, KerangkaHalaman, Rupiah, Tombol, kelasTombol } from "@/components/ui";
import { hitungBiayaTersembunyi } from "@/lib/pricing";
import { ambilBiayaTetap } from "@/lib/supabase/biaya";
import { buatClientServer } from "@/lib/supabase/server";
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
  const supabase = await buatClientServer();
  const biaya = await ambilBiayaTetap(supabase);

  return (
    <>
      {biaya.length > 0 ? (
        <Kartu
          judul="Biaya tersembunyi"
          keterangan="Gas, listrik, tenaga, dan alat, sudah dibagi per porsi."
          aksi={
            <Link href="/app/biaya" className={kelasTombol("kedua", "kecil")}>
              Ubah
            </Link>
          }
        >
          <Rupiah nilai={hitungBiayaTersembunyi(biaya)} ukuran="sedang" />
          <span className="ml-1 text-base text-tinta-redup">per porsi</span>
        </Kartu>
      ) : (
        <Kartu
          judul="Hitung biaya tersembunyi"
          keterangan="Gas, listrik, tenaga kamu, dan alat jarang masuk hitungan. Jawab beberapa pertanyaan, CekCuan yang menghitung per porsinya."
        >
          <Link href="/app/biaya" className={kelasTombol("utama", "normal", true)}>
            Mulai hitung
          </Link>
        </Kartu>
      )}

      <Kartu keterangan={`Masuk sebagai ${user.email ?? "pengguna"}.`}>
        <form action={keluar}>
          <Tombol type="submit" varian="kedua" penuh>
            Keluar
          </Tombol>
        </form>
      </Kartu>
    </>
  );
}
