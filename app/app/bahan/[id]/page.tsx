import { Suspense } from "react";
import { HalamanBahan } from "@/components/menu/halaman-bahan";
import { KerangkaHalaman, Memuat } from "@/components/ui";
import { ambilDataHarga } from "@/lib/supabase/harga";
import { buatClientServer } from "@/lib/supabase/server";
import { wajibMasuk } from "@/lib/supabase/sesi";
import { hapusBahan, simpanBahanLaluSegarkan } from "../../menu/aksi";
import { TidakAda } from "../../menu/tidak-ada";

export const metadata = { title: "Ubah bahan" };

export default function HalamanUbahBahan({ params }: PageProps<"/app/bahan/[id]">) {
  return (
    <Suspense
      fallback={
        <KerangkaHalaman judul="Bahan" kembaliKe="/app/menu">
          <Memuat teks="Memuat bahan" kartu={1} baris={4} />
        </KerangkaHalaman>
      }
    >
      <IsiUbahBahan params={params} />
    </Suspense>
  );
}

async function IsiUbahBahan({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await wajibMasuk();
  const supabase = await buatClientServer();
  const data = await ambilDataHarga(supabase);

  const awal = data.bahan.find((b) => b.id === id);
  if (id !== "baru" && !awal) return <TidakAda apa="Bahan" />;

  return (
    <HalamanBahan
      data={data}
      awal={awal}
      dasar="/app"
      simpanBahan={simpanBahanLaluSegarkan}
      hapusBahan={hapusBahan}
    />
  );
}
