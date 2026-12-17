import { Suspense } from "react";
import { LangkahAwal } from "@/components/beranda/langkah";
import { RingkasanBeranda } from "@/components/beranda/ringkasan";
import { IkonPengguna, KerangkaHalaman, Memuat, TautanKepala } from "@/components/ui";
import { ambilCatatan } from "@/lib/supabase/catatan";
import { ambilDataHarga } from "@/lib/supabase/harga";
import { buatClientServer } from "@/lib/supabase/server";
import { wajibMasuk } from "@/lib/supabase/sesi";

export const metadata = { title: "Beranda" };

// Kerangka halaman langsung tampil. Bagian yang membaca sesi login (cookie)
// ada di dalam <Suspense>, sesuai aturan Cache Components di next.config.ts.
export default function BerandaApp() {
  return (
    <KerangkaHalaman
      judul="Beranda"
      tab={{ dasar: "/app", aktif: "beranda" }}
      aksiKepala={<TautanKepala href="/app/akun" label="Akun" Ikon={IkonPengguna} />}
      lebar
    >
      <Suspense fallback={<Memuat teks="Memuat ringkasan kamu" baris={4} />}>
        <IsiBeranda />
      </Suspense>
    </KerangkaHalaman>
  );
}

async function IsiBeranda() {
  await wajibMasuk();
  const supabase = await buatClientServer();
  const [data, catatan] = await Promise.all([ambilDataHarga(supabase), ambilCatatan(supabase)]);

  const adaHarga = data.menu.some((m) => Object.keys(m.hargaTerpasang ?? {}).length > 0);
  const langkah = [
    {
      judul: "Tulis menu dan bahannya",
      keterangan: "Takaran bahan tiap porsi jadi dasar modal.",
      selesai: data.menu.length > 0,
      href: "/app/menu/baru",
      tombol: "Tambah menu",
    },
    {
      judul: "Hitung biaya tersembunyi",
      keterangan: "Gas, listrik, tenaga kamu, dan alat jarang masuk hitungan. Jawab beberapa pertanyaan, CekCuan yang membaginya per porsi.",
      selesai: data.biayaTetap.length > 0,
      href: "/app/biaya",
      tombol: "Mulai hitung",
    },
    {
      judul: "Atur kanal jualan",
      keterangan: "Jual langsung, lewat WA, atau ojol: potongannya beda-beda. Isi komisi dan kemasannya.",
      selesai: data.kanal.length > 0,
      href: "/app/kanal",
      tombol: "Atur kanal",
    },
    {
      judul: "Pasang harga di tiap kanal",
      keterangan: "Lihat harga minimalnya, lalu tulis harga yang kamu pakai.",
      selesai: adaHarga,
      href: "/app/harga",
      tombol: "Cek harga",
    },
  ];

  return (
    <>
      {langkah.some((l) => !l.selesai) && <LangkahAwal langkah={langkah} />}
      {adaHarga && <RingkasanBeranda data={{ ...data, catatan }} dasar="/app" />}
    </>
  );
}
