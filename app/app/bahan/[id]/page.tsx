import { Suspense } from "react";
import { HalamanBahan } from "@/components/menu/halaman-bahan";
import { KerangkaHalaman, Memuat } from "@/components/ui";
import { ambilMenuDanBahan } from "@/lib/supabase/menu";
import { buatClientServer } from "@/lib/supabase/server";
import { wajibMasuk } from "@/lib/supabase/sesi";
import { hapusBahan, simpanBahanLaluKembali } from "../../menu/aksi";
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
  const { menu, bahan } = await ambilMenuDanBahan(supabase);

  const awal = bahan.find((b) => b.id === id);
  if (id !== "baru" && !awal) return <TidakAda apa="Bahan" />;

  return (
    <HalamanBahan
      daftarBahan={bahan}
      daftarMenu={menu}
      awal={awal}
      kembaliKe="/app/menu"
      simpanBahan={simpanBahanLaluKembali}
      hapusBahan={hapusBahan}
    />
  );
}
