import { Suspense } from "react";
import { Simulasi } from "@/components/simulasi/simulasi";
import { KerangkaHalaman, Memuat } from "@/components/ui";
import { ambilDataHarga } from "@/lib/supabase/harga";
import { buatClientServer } from "@/lib/supabase/server";
import { wajibMasuk } from "@/lib/supabase/sesi";
import { simpanBahanLaluSegarkan } from "../menu/aksi";

export const metadata = { title: "Simulasi" };

// Data login dan menu dibaca di dalam <Suspense>, sesuai aturan Cache Components.
export default function HalamanSimulasi() {
  return (
    <KerangkaHalaman
      judul="Simulasi"
      keterangan="Coba dulu di sini sebelum ikut promo atau saat harga bahan naik."
      tab={{ dasar: "/app", aktif: "simulasi" }}
      lebar
    >
      <Suspense fallback={<Memuat teks="Menyiapkan menu kamu" baris={4} />}>
        <IsiSimulasi />
      </Suspense>
    </KerangkaHalaman>
  );
}

async function IsiSimulasi() {
  await wajibMasuk();
  const supabase = await buatClientServer();
  return <Simulasi data={await ambilDataHarga(supabase)} dasar="/app" simpanBahan={simpanBahanLaluSegarkan} />;
}
