import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { TandaLogo } from "@/components/logo";
import { BadgeStatus, IkonCentang, IkonKembali, IkonLanjut, IkonUntung, Rupiah, kelasTombol } from "@/components/ui";
import { ambilUser } from "@/lib/supabase/sesi";
import { FormMasuk } from "./form-masuk";

export const metadata = { title: "Masuk" };

// Form langsung tampil tanpa menunggu Supabase. Pengecekan "sudah login?"
// jalan terpisah di dalam <Suspense> (aturan Cache Components).
export default function HalamanMasuk() {
  return (
    <div className="min-h-dvh bg-meja lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-3 lg:p-3">
      <Suspense fallback={null}>
        <AlihkanKalauSudahMasuk />
      </Suspense>

      {/* Kiri: form di atas kertas bergaris. */}
      <div className="relative flex min-h-dvh flex-col overflow-hidden bg-kertas px-5 py-5 sm:px-10 lg:min-h-0 lg:rounded-[2rem] lg:px-12 lg:py-8">
        <div
          aria-hidden="true"
          className="bergaris pointer-events-none absolute inset-0 opacity-80 [mask-image:linear-gradient(to_bottom,transparent_62%,black)]"
        />

        <header className="relative flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2 rounded-kontrol text-xl font-bold tracking-tight">
            <TandaLogo ukuran={32} />
            CekCuan
          </Link>
          <Link href="/" className={kelasTombol("hantu", "kecil")}>
            <IkonKembali ukuran={18} />
            Halaman depan
          </Link>
        </header>

        <main className="relative mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-10">
          <span className="mx-auto inline-flex size-16 items-center justify-center rounded-kartu bg-langit shadow-[0_10px_24px_-12px_rgb(23_103_168/0.6)]">
            <TandaLogo ukuran={40} terang />
          </span>
          <h1 className="mt-5 text-center text-2xl font-bold tracking-tight md:text-3xl">Masuk ke CekCuan</h1>
          <p className="mt-2 mb-8 text-center text-base text-tinta-redup">Menu dan harga kamu tersimpan, buka lagi kapan saja.</p>

          <FormMasuk />

          <div className="my-6 flex items-center gap-3 text-sm text-tinta-redup">
            <span className="h-0.5 flex-1 border-t-2 border-dashed border-garis" />
            atau
            <span className="h-0.5 flex-1 border-t-2 border-dashed border-garis" />
          </div>
          <Link href="/demo" className={kelasTombol("kedua", "normal", true)}>
            Coba demo tanpa daftar
            <IkonLanjut ukuran={20} />
          </Link>
        </main>

        <p className="relative text-center text-sm text-tinta-redup lg:text-left">
          Data kamu hanya bisa dibuka oleh akun kamu sendiri.
        </p>
      </div>

      {/* Kanan (desktop): bidang biru dengan janji CekCuan dan cuplikan Beranda. */}
      <aside
        aria-label="Yang kamu dapat di CekCuan"
        className="relative hidden flex-col overflow-hidden rounded-[2rem] bg-langit p-12 [--color-tinta-redup:#1d3f63] lg:flex"
      >
        <h2 className="max-w-md text-4xl leading-tight font-bold tracking-tight text-balance">
          Tahu untung tiap porsi, sebelum harga merugikan
        </h2>
        <ul className="mt-6 flex flex-col gap-2.5 text-base">
          {["Harga minimal di tiap kanal jualan", "Catat jualan, untungnya langsung terhitung", "Tahu harga mana yang perlu dinaikkan"].map(
            (t) => (
              <li key={t} className="flex items-center gap-2.5 font-medium">
                <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-tinta text-kertas">
                  <IkonCentang ukuran={14} strokeWidth={3} />
                </span>
                {t}
              </li>
            ),
          )}
        </ul>
        <CuplikanBeranda />
      </aside>
    </div>
  );
}

/** Cuplikan Beranda yang dimiringkan, dari komponen yang sama dengan aplikasi. Hiasan, jadi disembunyikan dari pembaca layar. */
function CuplikanBeranda() {
  const batang = [58, 70, 50, 82, 100, 88, 64];
  const harga = [
    { menu: "Es teh manis", kanal: "Ojol, komisi 20%", dari: 5_000, jadi: 11_000, status: "merah" as const },
    { menu: "Ayam geprek", kanal: "Ojol, komisi 20%", dari: 17_000, jadi: 21_000, status: "kuning" as const },
    { menu: "Seblak", kanal: "Pesan lewat WA", dari: 12_000, jadi: 13_500, status: "kuning" as const },
  ];
  return (
    <div aria-hidden="true" className="pointer-events-none absolute -right-24 -bottom-28 left-24 top-[25rem] select-none">
      <div className="w-[46rem] origin-top-left [transform:perspective(2200px)_rotateX(22deg)_rotateZ(-12deg)]">
        <div className="flex flex-col gap-4 rounded-[2rem] bg-meja p-5 shadow-[0_40px_80px_-30px_rgb(11_37_69/0.55)]">
          <div className="flex items-center gap-2 px-1 text-xl font-bold tracking-tight">
            <TandaLogo ukuran={28} />
            Beranda
          </div>
          <div className="flex items-center justify-between rounded-kartu bg-langit p-5">
            <div>
              <p className="flex items-center gap-2 text-sm font-semibold">
                <IkonUntung ukuran={18} />
                Untung 7 hari terakhir
              </p>
              <Rupiah nilai={735_713} ukuran="besar" className="mt-1" />
            </div>
            <dl className="grid grid-cols-2 divide-x-2 divide-dashed divide-tinta/20 text-left">
              <div className="pr-4">
                <dt className="text-sm text-tinta-redup">Porsi</dt>
                <dd className="text-lg font-bold">439</dd>
              </div>
              <div className="pl-4">
                <dt className="text-sm text-tinta-redup">Untung/porsi</dt>
                <dd className="text-lg font-bold">
                  <Rupiah nilai={1_676} />
                </dd>
              </div>
            </dl>
          </div>
          <div className="grid grid-cols-[1.2fr_1fr] gap-4">
            <div className="rounded-kartu border-2 border-garis bg-kertas p-5">
              <p className="font-semibold">Untung tiap hari</p>
              <div className="mt-4 flex h-32 items-end gap-3 border-b-2 border-garis-tegas">
                {batang.map((t, i) => (
                  <span
                    key={i}
                    className={i === 4 ? "flex-1 rounded-t-full bg-tinta" : "flex-1 rounded-t-full bg-langit-tua"}
                    style={{ height: `${t}%` }}
                  />
                ))}
              </div>
            </div>
            <div className="rounded-kartu border-2 border-garis bg-kertas p-5">
              <p className="font-semibold">Naikkan harga ini dulu</p>
              <ul className="mt-2 divide-y-2 divide-dashed divide-garis">
                {harga.map((h) => (
                  <li key={h.menu + h.kanal} className="flex items-center justify-between gap-2 py-2.5">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold">{h.menu}</p>
                      <p className="text-sm">
                        <Rupiah nilai={h.dari} /> jadi <Rupiah nilai={h.jadi} />
                      </p>
                    </div>
                    <BadgeStatus status={h.status} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Sudah login? Tidak perlu lihat form lagi, langsung ke beranda. */
async function AlihkanKalauSudahMasuk() {
  if (await ambilUser()) redirect("/app");
  return null;
}
