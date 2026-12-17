import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { Kartu, KerangkaHalaman } from "@/components/ui";
import { ambilUser } from "@/lib/supabase/sesi";
import { FormMasuk } from "./form-masuk";

export const metadata = { title: "Masuk" };

// Form langsung tampil tanpa menunggu Supabase. Pengecekan "sudah login?"
// jalan terpisah di dalam <Suspense> (aturan Cache Components).
export default function HalamanMasuk() {
  return (
    <KerangkaHalaman
      judul="Masuk ke CekCuan"
      keterangan="Simpan menu dan harga kamu supaya bisa dibuka lagi kapan saja."
      kembaliKe="/"
    >
      <Suspense fallback={null}>
        <AlihkanKalauSudahMasuk />
      </Suspense>
      <Kartu>
        <FormMasuk />
      </Kartu>
      <p className="text-center text-sm text-tinta-redup">
        Cuma mau lihat-lihat?{" "}
        <Link href="/demo" className="font-semibold text-nila-tua">
          Coba demo tanpa daftar
        </Link>
      </p>
    </KerangkaHalaman>
  );
}

/** Sudah login? Tidak perlu lihat form lagi, langsung ke beranda. */
async function AlihkanKalauSudahMasuk() {
  if (await ambilUser()) redirect("/app");
  return null;
}
