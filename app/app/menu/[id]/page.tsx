import { Suspense } from "react";
import { FormMenu } from "@/components/menu/form-menu";
import { KerangkaHalaman, Memuat } from "@/components/ui";
import { ambilBiayaTetap } from "@/lib/supabase/biaya";
import { ambilMenuDanBahan } from "@/lib/supabase/menu";
import { buatClientServer } from "@/lib/supabase/server";
import { wajibMasuk } from "@/lib/supabase/sesi";
import { hapusMenu, simpanBahan, simpanMenu } from "../aksi";
import { TidakAda } from "../tidak-ada";

export const metadata = { title: "Ubah menu" };

export default function HalamanUbahMenu({ params }: PageProps<"/app/menu/[id]">) {
  return (
    <Suspense
      fallback={
        <KerangkaHalaman judul="Menu" kembaliKe="/app/menu" lebar>
          <Memuat teks="Memuat menu" />
        </KerangkaHalaman>
      }
    >
      <IsiUbahMenu params={params} />
    </Suspense>
  );
}

async function IsiUbahMenu({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await wajibMasuk();
  const supabase = await buatClientServer();
  const [{ menu, bahan }, biayaTetap] = await Promise.all([ambilMenuDanBahan(supabase), ambilBiayaTetap(supabase)]);

  const awal = menu.find((m) => m.id === id);
  if (id !== "baru" && !awal) return <TidakAda apa="Menu" />;

  return (
    <FormMenu
      daftarBahan={bahan}
      daftarMenu={menu}
      biayaTetap={biayaTetap}
      awal={awal}
      kembaliKe="/app/menu"
      simpanMenu={simpanMenu}
      simpanBahan={simpanBahan}
      hapusMenu={hapusMenu}
    />
  );
}
