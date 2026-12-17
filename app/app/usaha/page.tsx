import Link from "next/link";
import { Suspense } from "react";
import { IkonBiaya, IkonEtalase, IkonKanal, IkonMenu, Kartu, KerangkaHalaman, Kisi, Memuat, Rupiah, kelasTombol } from "@/components/ui";
import { formatAngka } from "@/lib/format";
import { hitungBiayaTersembunyi } from "@/lib/pricing";
import { ambilBiayaTetap } from "@/lib/supabase/biaya";
import { ambilProfilKanal } from "@/lib/supabase/kanal";
import { ambilMenuDanBahan } from "@/lib/supabase/menu";
import { buatClientServer } from "@/lib/supabase/server";
import { wajibMasuk } from "@/lib/supabase/sesi";

export const metadata = { title: "Usaha" };

// Kerangka halaman langsung tampil. Bagian yang membaca sesi login (cookie)
// ada di dalam <Suspense>, sesuai aturan Cache Components di next.config.ts.
export default function HalamanUsaha() {
  return (
    <KerangkaHalaman
      judul="Usaha"
      keterangan="Yang dipakai menghitung harga: menu, biaya, dan kanal jualan kamu."
      tab={{ dasar: "/app", aktif: "usaha" }}
      lebar
    >
      <Suspense fallback={<Memuat teks="Memuat usaha kamu" kartu={4} baris={1} />}>
        <IsiUsaha />
      </Suspense>
    </KerangkaHalaman>
  );
}

async function IsiUsaha() {
  await wajibMasuk();
  const supabase = await buatClientServer();
  const [biaya, profil, { menu, bahan }] = await Promise.all([
    ambilBiayaTetap(supabase),
    ambilProfilKanal(supabase),
    ambilMenuDanBahan(supabase),
  ]);
  // Satu tombol utama per layar, mengikuti urutan alur: menu, biaya, lalu kanal.
  const langkahBerikut = menu.length === 0 ? "menu" : biaya.length === 0 ? "biaya" : "kanal";

  return (
    <>
      {/* Tinggi kartu sebaris disamakan. */}
      <Kisi className="*:h-full">
        {menu.length > 0 ? (
          <Kartu
            ikon={IkonMenu}
            judul="Menu dan bahan"
            keterangan={menu.map((m) => m.nama).join(", ")}
            aksi={
              <Link href="/app/menu" className={kelasTombol("kedua", "kecil")}>
                Ubah
              </Link>
            }
          >
            <span className="text-base text-tinta-redup">
              {formatAngka(menu.length)} menu, {formatAngka(bahan.length)} bahan belanja
            </span>
          </Kartu>
        ) : (
          <Kartu
            ikon={IkonMenu}
            judul="Tulis menu dan bahannya"
            keterangan="Takaran bahan tiap porsi jadi dasar modal. Dari sini harga minimal tiap kanal dihitung."
          >
            <Link href="/app/menu/baru" className={kelasTombol("utama", "normal", true)}>
              Tambah menu
            </Link>
          </Kartu>
        )}

        {biaya.length > 0 ? (
          <Kartu
            ikon={IkonBiaya}
            judul="Biaya tersembunyi"
            keterangan="Gas, listrik, tenaga, dan alat, sudah dibagi per porsi."
            aksi={
              <Link href="/app/biaya" className={kelasTombol("kedua", "kecil")}>
                Ubah
              </Link>
            }
          >
            <Rupiah nilai={hitungBiayaTersembunyi(biaya)} ukuran="sedang" />
            <span className="ml-1 text-base text-tinta-redup">per porsi</span>
          </Kartu>
        ) : (
          <Kartu
            ikon={IkonBiaya}
            judul="Hitung biaya tersembunyi"
            keterangan="Gas, listrik, tenaga kamu, dan alat jarang masuk hitungan. Jawab beberapa pertanyaan, CekCuan yang menghitung per porsinya."
          >
            <Link href="/app/biaya" className={kelasTombol(langkahBerikut === "biaya" ? "utama" : "kedua", "normal", true)}>
              Mulai hitung
            </Link>
          </Kartu>
        )}

        {profil.kanal.length > 0 ? (
          <Kartu
            ikon={IkonKanal}
            judul="Kanal jualan"
            keterangan={profil.kanal.map((k) => k.nama).join(", ")}
            aksi={
              <Link href="/app/kanal" className={kelasTombol("kedua", "kecil")}>
                Ubah
              </Link>
            }
          >
            <span className="text-base text-tinta-redup">Target untung </span>
            <Rupiah nilai={profil.targetUntung} ukuran="sedang" />
            <span className="ml-1 text-base text-tinta-redup">per porsi</span>
          </Kartu>
        ) : (
          <Kartu
            ikon={IkonKanal}
            judul="Atur kanal jualan"
            keterangan="Jual langsung, lewat WA, atau ojol: potongannya beda-beda. Isi komisi dan kemasan tiap kanal supaya harganya bisa dihitung."
          >
            <Link href="/app/kanal" className={kelasTombol(langkahBerikut === "kanal" ? "utama" : "kedua", "normal", true)}>
              Atur kanal
            </Link>
          </Kartu>
        )}

        {profil.kanal.length > 0 && (
          <Kartu ikon={IkonEtalase}
            judul="Etalase" keterangan="Bagikan halaman menu kamu, pembeli memesan lewat WhatsApp.">
            <Link href="/app/etalase" className={kelasTombol("kedua", "normal", true)}>
              Atur etalase
            </Link>
          </Kartu>
        )}
      </Kisi>


    </>
  );
}
