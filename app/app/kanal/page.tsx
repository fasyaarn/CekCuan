import { Suspense } from "react";
import { Kartu, KerangkaHalaman } from "@/components/ui";
import { dariKanal, profilContoh } from "@/lib/kanal/form";
import { ambilProfilKanal } from "@/lib/supabase/kanal";
import { buatClientServer } from "@/lib/supabase/server";
import { wajibMasuk } from "@/lib/supabase/sesi";
import { FormKanal } from "./form-kanal";

export const metadata = { title: "Kanal jualan" };

// Data login dan kanal dibaca di dalam <Suspense>, sesuai aturan Cache Components.
export default function HalamanKanal() {
  return (
    <Suspense
      fallback={
        <KerangkaHalaman judul="Kanal jualan" kembaliKe="/app">
          <Kartu judul="Memuat kanal kamu..." />
        </KerangkaHalaman>
      }
    >
      <IsiKanal />
    </Suspense>
  );
}

async function IsiKanal() {
  await wajibMasuk();
  const supabase = await buatClientServer();
  const { kanal, targetUntung } = await ambilProfilKanal(supabase);

  // Belum punya kanal: mulai dari contoh. Target 0 di database = belum pernah diisi.
  const awal =
    kanal.length > 0 ? dariKanal(kanal, targetUntung) : profilContoh(targetUntung > 0 ? targetUntung : null);
  return <FormKanal awal={awal} masihContoh={kanal.length === 0} />;
}
