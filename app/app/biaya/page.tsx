import { Suspense } from "react";
import { KerangkaHalaman, Memuat } from "@/components/ui";
import { dariBiayaTetap } from "@/lib/biaya/jawaban";
import { ambilBiayaTetap } from "@/lib/supabase/biaya";
import { buatClientServer } from "@/lib/supabase/server";
import { wajibMasuk } from "@/lib/supabase/sesi";
import { WizardBiaya } from "./wizard";

export const metadata = { title: "Biaya tersembunyi" };

// Data login dan biaya dibaca di dalam <Suspense>, sesuai aturan Cache Components.
export default function HalamanBiaya() {
  return (
    <Suspense
      fallback={
        <KerangkaHalaman judul="Biaya tersembunyi" kembaliKe="/app/usaha" lebar>
          <Memuat teks="Memuat biaya kamu" />
        </KerangkaHalaman>
      }
    >
      <IsiBiaya />
    </Suspense>
  );
}

async function IsiBiaya() {
  await wajibMasuk();
  const supabase = await buatClientServer();
  const tersimpan = await ambilBiayaTetap(supabase);
  return <WizardBiaya awal={dariBiayaTetap(tersimpan)} sudahPernahIsi={tersimpan.length > 0} />;
}
