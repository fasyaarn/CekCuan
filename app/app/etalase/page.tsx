import { Suspense } from "react";
import { KerangkaHalaman, Memuat } from "@/components/ui";
import { ambilProfilKanal } from "@/lib/supabase/kanal";
import { buatClientServer } from "@/lib/supabase/server";
import { wajibMasuk } from "@/lib/supabase/sesi";
import { FormEtalase } from "./form-etalase";

export const metadata = { title: "Etalase" };

export default function HalamanEtalase() {
  return (
    <KerangkaHalaman
      judul="Etalase"
      keterangan="Halaman menu yang bisa kamu bagikan. Pembeli memesan lewat WhatsApp."
      kembaliKe="/app/usaha"
      lebar
    >
      <Suspense fallback={<Memuat teks="Memuat etalase kamu" baris={4} />}>
        <IsiEtalase />
      </Suspense>
    </KerangkaHalaman>
  );
}

async function IsiEtalase() {
  await wajibMasuk();
  const supabase = await buatClientServer();
  const [{ kanal }, usaha] = await Promise.all([
    ambilProfilKanal(supabase),
    supabase.from("usaha").select("nama, slug, nomor_wa, kanal_etalase_id").maybeSingle(),
  ]);
  if (usaha.error) throw usaha.error;
  const u = usaha.data;

  return (
    <FormEtalase
      awal={{
        nama: u?.nama === "Usaha saya" ? "" : (u?.nama ?? ""),
        slug: u?.slug ?? "",
        nomorWa: u?.nomor_wa ?? "",
        kanalId: u?.kanal_etalase_id ?? "",
      }}
      slugTayang={u?.kanal_etalase_id && u.nomor_wa ? u.slug : null}
      kanal={kanal.map((k) => ({ id: k.id, nama: k.nama }))}
    />
  );
}
