import { Suspense } from "react";
import { Kartu, KerangkaHalaman, Memuat } from "@/components/ui";
import type { Etalase } from "@/lib/etalase/pesan";
import { buatClientServer } from "@/lib/supabase/server";
import { Pesanan } from "./pesanan";

export const metadata = { title: "Menu" };

// Halaman publik: tanpa login. Datanya hanya dari fungsi ambil_etalase().
export default function HalamanToko({ params }: PageProps<"/toko/[slug]">) {
  return (
    <Suspense
      fallback={
        <KerangkaHalaman judul="Menu" lebar>
          <Memuat teks="Memuat menu" kartu={4} baris={1} />
        </KerangkaHalaman>
      }
    >
      <IsiToko params={params} />
    </Suspense>
  );
}

async function IsiToko({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await buatClientServer();
  const { data, error } = await supabase.rpc("ambil_etalase", { p_slug: slug });
  if (error) throw error;

  if (!data) {
    return (
      <KerangkaHalaman judul="Toko tidak ditemukan">
        <Kartu keterangan="Alamatnya salah, atau tokonya sedang tidak ditampilkan. Tanyakan tautan terbaru ke penjualnya." />
      </KerangkaHalaman>
    );
  }
  // Bentuk JSON ditentukan oleh fungsi di database.
  return <Pesanan etalase={data as unknown as Etalase} />;
}
