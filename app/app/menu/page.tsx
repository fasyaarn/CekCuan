import { Suspense } from "react";
import { DaftarMenuBahan } from "@/components/menu/daftar-menu";
import { KerangkaHalaman, Memuat } from "@/components/ui";
import { ambilMenuDanBahan } from "@/lib/supabase/menu";
import { buatClientServer } from "@/lib/supabase/server";
import { wajibMasuk } from "@/lib/supabase/sesi";

export const metadata = { title: "Menu dan bahan" };

// Data login dan menu dibaca di dalam <Suspense>, sesuai aturan Cache Components.
export default function HalamanMenu() {
  return (
    <Suspense
      fallback={
        <KerangkaHalaman judul="Menu dan bahan" kembaliKe="/app/usaha" lebar>
          <Memuat teks="Memuat menu kamu" baris={4} />
        </KerangkaHalaman>
      }
    >
      <IsiMenu />
    </Suspense>
  );
}

async function IsiMenu() {
  await wajibMasuk();
  const supabase = await buatClientServer();
  const { menu, bahan } = await ambilMenuDanBahan(supabase);
  return <DaftarMenuBahan menu={menu} bahan={bahan} dasar="/app" kembaliKe="/app/usaha" />;
}
