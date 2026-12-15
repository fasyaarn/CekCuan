import Link from "next/link";
import { Suspense } from "react";
import { Kartu, KerangkaHalaman, kelasTombol } from "@/components/ui";
import { ambilCatatan } from "@/lib/supabase/catatan";
import { ambilDataHarga } from "@/lib/supabase/harga";
import { buatClientServer } from "@/lib/supabase/server";
import { wajibMasuk } from "@/lib/supabase/sesi";
import { CatatAkun, MemuatCatatan } from "./catat-akun";

export const metadata = { title: "Catat jualan" };

// Data login dan catatan dibaca di dalam <Suspense>, sesuai aturan Cache Components.
export default function HalamanCatat() {
  return (
    <Suspense fallback={<MemuatCatatan />}>
      <IsiCatat />
    </Suspense>
  );
}

async function IsiCatat() {
  await wajibMasuk();
  const supabase = await buatClientServer();
  const [data, catatan] = await Promise.all([ambilDataHarga(supabase), ambilCatatan(supabase)]);

  if (data.menu.length === 0) {
    return (
      <BelumSiap
        judul="Tambah menu dulu"
        keterangan="Jualan dicatat per menu. Tulis menu dan bahannya supaya untungnya bisa dihitung."
        href="/app/menu/baru"
        tombol="Tambah menu"
      />
    );
  }
  if (data.kanal.length === 0) {
    return (
      <BelumSiap
        judul="Atur kanal jualan dulu"
        keterangan="Jualan dicatat per kanal. Isi komisi dan kemasan tempat kamu jualan."
        href="/app/kanal"
        tombol="Atur kanal"
      />
    );
  }
  return <CatatAkun data={{ ...data, catatan }} />;
}

function BelumSiap({ judul, keterangan, href, tombol }: { judul: string; keterangan: string; href: string; tombol: string }) {
  return (
    <KerangkaHalaman judul="Catat jualan" kembaliKe="/app" lebar>
      <Kartu judul={judul} keterangan={keterangan}>
        <Link href={href} className={kelasTombol("utama", "normal", true)}>
          {tombol}
        </Link>
      </Kartu>
    </KerangkaHalaman>
  );
}
