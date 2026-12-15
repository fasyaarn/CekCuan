import Link from "next/link";
import { Suspense } from "react";
import { Kartu, KerangkaHalaman, Rupiah, Tombol, kelasTombol } from "@/components/ui";
import { formatAngka } from "@/lib/format";
import { hitungBiayaTersembunyi } from "@/lib/pricing";
import { ambilBiayaTetap } from "@/lib/supabase/biaya";
import { ambilProfilKanal } from "@/lib/supabase/kanal";
import { ambilMenuDanBahan } from "@/lib/supabase/menu";
import { buatClientServer } from "@/lib/supabase/server";
import { wajibMasuk } from "@/lib/supabase/sesi";
import { keluar } from "./aksi";

export const metadata = { title: "Beranda" };

// Kerangka halaman langsung tampil. Bagian yang membaca sesi login (cookie)
// ada di dalam <Suspense>, sesuai aturan Cache Components di next.config.ts.
export default function BerandaApp() {
  return (
    <KerangkaHalaman judul="Beranda">
      <Suspense fallback={<Kartu judul="Memuat akun kamu..." />}>
        <IsiBeranda />
      </Suspense>
    </KerangkaHalaman>
  );
}

async function IsiBeranda() {
  const user = await wajibMasuk();
  const supabase = await buatClientServer();
  const [biaya, profil, { menu, bahan }] = await Promise.all([
    ambilBiayaTetap(supabase),
    ambilProfilKanal(supabase),
    ambilMenuDanBahan(supabase),
  ]);
  // Satu tombol utama per layar, mengikuti urutan alur: menu, biaya, kanal, lalu cek harga.
  const langkahBerikut =
    menu.length === 0 ? "menu" : biaya.length === 0 ? "biaya" : profil.kanal.length === 0 ? "kanal" : "harga";

  return (
    <>
      {menu.length > 0 ? (
        <Kartu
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
          judul="Tulis menu dan bahannya"
          keterangan="Takaran bahan tiap porsi jadi dasar modal. Dari sini harga minimal tiap kanal dihitung."
        >
          <Link href="/app/menu/baru" className={kelasTombol("utama", "normal", true)}>
            Tambah menu
          </Link>
        </Kartu>
      )}

      {profil.kanal.length > 0 && (
        <Kartu
          judul="Harga per kanal"
          keterangan="Harga minimal tiap menu di tiap kanal, dan apakah harga yang kamu pasang sudah aman."
        >
          <Link href="/app/harga" className={kelasTombol(langkahBerikut === "harga" ? "utama" : "kedua", "normal", true)}>
            Cek harga
          </Link>
        </Kartu>
      )}

      {menu.length > 0 && profil.kanal.length > 0 && (
        <Kartu
          judul="Catat jualan"
          keterangan="Tulis berapa porsi yang terjual hari ini, lalu lihat untung riilnya."
        >
          <Link href="/app/catat" className={kelasTombol("kedua", "normal", true)}>
            Catat jualan hari ini
          </Link>
        </Kartu>
      )}

      {profil.kanal.length > 0 && (
        <Kartu
          judul="Simulasi promo"
          keterangan="Mau ikut diskon? Cek dulu masih untung atau malah rugi per porsi."
        >
          <Link href="/app/promo" className={kelasTombol("kedua", "normal", true)}>
            Coba simulasi
          </Link>
        </Kartu>
      )}

      {biaya.length > 0 ? (
        <Kartu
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
          judul="Atur kanal jualan"
          keterangan="Jual langsung, lewat WA, atau ojol: potongannya beda-beda. Isi komisi dan kemasan tiap kanal supaya harganya bisa dihitung."
        >
          <Link href="/app/kanal" className={kelasTombol(langkahBerikut === "kanal" ? "utama" : "kedua", "normal", true)}>
            Atur kanal
          </Link>
        </Kartu>
      )}

      {profil.kanal.length > 0 && (
        <Kartu judul="Etalase" keterangan="Bagikan halaman menu kamu, pembeli memesan lewat WhatsApp.">
          <Link href="/app/etalase" className={kelasTombol("kedua", "normal", true)}>
            Atur etalase
          </Link>
        </Kartu>
      )}

      <Kartu keterangan={`Masuk sebagai ${user.email ?? "pengguna"}.`}>
        <form action={keluar}>
          <Tombol type="submit" varian="kedua" penuh>
            Keluar
          </Tombol>
        </form>
      </Kartu>
    </>
  );
}
