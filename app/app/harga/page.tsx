import { Suspense } from "react";
import { DaftarHarga } from "@/components/harga/daftar-harga";
import { KerangkaHalaman, Memuat } from "@/components/ui";
import { ringkasUsaha } from "@/lib/demo/ringkasan";
import { ambilDataHarga } from "@/lib/supabase/harga";
import { buatClientServer } from "@/lib/supabase/server";
import { wajibMasuk } from "@/lib/supabase/sesi";
import { simpanHarga } from "./aksi";

export const metadata = { title: "Harga per kanal" };

// Data login dan menu dibaca di dalam <Suspense>, sesuai aturan Cache Components.
export default function HalamanHarga() {
  return (
    <KerangkaHalaman
      judul="Harga per kanal"
      keterangan="Harga minimal tiap menu di tiap kanal, dan apakah harga yang kamu pasang sudah aman."
      tab={{ dasar: "/app", aktif: "harga" }}
      lebar
    >
      <Suspense fallback={<Memuat teks="Menghitung harga kamu" baris={4} />}>
        <IsiHarga />
      </Suspense>
    </KerangkaHalaman>
  );
}

async function IsiHarga() {
  await wajibMasuk();
  const supabase = await buatClientServer();
  const data = await ambilDataHarga(supabase);

  return (
    <DaftarHarga
      ringkasan={ringkasUsaha(data)}
      target={data.usaha.targetUntungPerPorsi}
      adaKanal={data.kanal.length > 0}
      adaBiaya={data.biayaTetap.length > 0}
      dasar="/app"
      simpanHarga={simpanHarga}
    />
  );
}
