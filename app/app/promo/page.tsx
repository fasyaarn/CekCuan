import { Suspense } from "react";
import { Kartu, KerangkaHalaman } from "@/components/ui";
import { ringkasUsaha } from "@/lib/demo/ringkasan";
import { ambilDataHarga } from "@/lib/supabase/harga";
import { buatClientServer } from "@/lib/supabase/server";
import { wajibMasuk } from "@/lib/supabase/sesi";
import { SimulatorPromo, type MenuPromo } from "./simulator";

export const metadata = { title: "Simulasi promo" };

// Data login dan menu dibaca di dalam <Suspense>, sesuai aturan Cache Components.
export default function HalamanPromo() {
  return (
    <KerangkaHalaman
      judul="Simulasi promo"
      keterangan="Cek dulu sebelum ikut diskon: masih untung, atau malah rugi per porsi?"
      kembaliKe="/app"
    >
      <Suspense fallback={<Kartu judul="Menyiapkan menu kamu..." />}>
        <IsiPromo />
      </Suspense>
    </KerangkaHalaman>
  );
}

async function IsiPromo() {
  await wajibMasuk();
  const supabase = await buatClientServer();
  const data = await ambilDataHarga(supabase);
  const ringkasan = ringkasUsaha(data);

  // Hanya menu yang modalnya bisa dihitung yang bisa disimulasikan.
  const menu: MenuPromo[] = ringkasan.menu.flatMap((m) =>
    m.lengkap ? [{ id: m.id, nama: m.nama, hpp: m.hpp, kanal: m.kanal }] : [],
  );

  return (
    <SimulatorPromo
      menu={menu}
      target={data.usaha.targetUntungPerPorsi}
      adaKanal={data.kanal.length > 0}
    />
  );
}
