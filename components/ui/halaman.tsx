import Link from "next/link";
import type { ReactNode } from "react";
import { gabung } from "./gabung";
import { IkonKembali } from "./ikon";
import { TabBawah, type PropsTab } from "./tab";

/**
 * Kerangka satu layar aplikasi, mobile-first. Di desktop, layar berisi banyak data memakai `lebar`
 * dan menyusun isinya dengan <Kisi> atau <DuaKolom>; form pendek tetap sempit supaya fokus:
 *
 *   ┌───────────────────────┐
 *   │ ‹  Judul              │  kepala (tombol kembali opsional)
 *   │    keterangan         │
 *   ├───────────────────────┤
 *   │ konten                │
 *   │                       │
 *   ├───────────────────────┤
 *   │ [   aksi utama    ]   │  aksiBawah, menempel di bawah layar
 *   └───────────────────────┘
 */
export function KerangkaHalaman({
  judul,
  keterangan,
  kembaliKe,
  aksiBawah,
  lebar = false,
  tab,
  aksiKepala,
  children,
}: {
  judul: ReactNode;
  keterangan?: ReactNode;
  /** href tombol kembali. Kosongkan untuk halaman paling atas. */
  kembaliKe?: string;
  aksiBawah?: ReactNode;
  /** Manfaatkan lebar layar desktop. Di HP tidak ada bedanya. */
  lebar?: boolean;
  /**
   * Navigasi bawah di HP dan tablet, untuk layar paling atas saja. Layar isian tetap fokus: tombol kembali dan aksiBawah,
   * tanpa tab, supaya tombol simpan tidak pernah tertutup.
   */
  tab?: PropsTab;
  /** Tautan kecil di kanan kepala, mis. ikon Akun di HP. */
  aksiKepala?: ReactNode;
  children: ReactNode;
}) {
  const wadah = gabung(
    "mx-auto w-full max-w-md px-4",
    lebar ? "md:max-w-3xl md:px-6 lg:max-w-5xl xl:max-w-6xl 2xl:max-w-7xl" : "md:max-w-xl",
  );

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <header className={gabung(wadah, "flex items-start gap-3 pt-5 pb-5 md:pt-8 md:pb-7")}>
        {kembaliKe && (
          <Link
            href={kembaliKe}
            aria-label="Kembali"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-garis bg-kertas text-tinta hover:border-langit"
          >
            <IkonKembali ukuran={22} />
          </Link>
        )}
        <div className="min-w-0 flex-1 pt-1">
          <h1 className="text-2xl leading-tight font-bold tracking-tight text-balance md:text-3xl">
            {judul}
          </h1>
          {/* Keterangan halaman hanya untuk pembaca layar, supaya kepala halaman tetap ringkas. */}
          {keterangan && <p className="sr-only">{keterangan}</p>}
        </div>
        {aksiKepala && <div className="shrink-0">{aksiKepala}</div>}
      </header>

      <main className={gabung(wadah, "flex flex-1 flex-col gap-4 pb-8 md:gap-6 md:pb-12")}>{children}</main>

      {aksiBawah && (
        <div className="sticky bottom-0 border-t-2 border-garis bg-kertas">
          <div className={gabung(wadah, "pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]")}>
            {/* Di layar lebar tombolnya tidak ikut melar. */}
            <div className={lebar ? "md:ml-auto md:max-w-sm" : undefined}>{aksiBawah}</div>
          </div>
        </div>
      )}

      {tab && <TabBawah {...tab} />}
    </div>
  );
}

/** Kartu-kartu setara: satu kolom di HP, lalu sebanyak yang muat (minimal 20rem) dan selalu mengisi lebar. */
export function Kisi({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={gabung(
        "grid grid-cols-[repeat(auto-fit,minmax(min(100%,20rem),1fr))] items-start gap-4 md:gap-6",
        className,
      )}
    >
      {children}
    </div>
  );
}

/**
 * Dua kolom di desktop, bertumpuk di HP dengan urutan kiri lalu kanan.
 * Kolom sempit (22rem) untuk form atau ringkasan. `menempel`: kolom sempit ikut terlihat saat digulir,
 * hanya untuk isi yang lebih pendek dari layar.
 */
export function DuaKolom({
  kiri,
  kanan,
  sempit = "kanan",
  menempel = false,
}: {
  kiri: ReactNode;
  kanan: ReactNode;
  sempit?: "kiri" | "kanan";
  menempel?: boolean;
}) {
  const kolom = (sisi: "kiri" | "kanan") =>
    gabung("flex min-w-0 flex-col gap-4 md:gap-6", menempel && sempit === sisi && "lg:sticky lg:top-6");
  return (
    <div
      className={gabung(
        "grid gap-4 md:gap-6 lg:items-start",
        sempit === "kiri" ? "lg:grid-cols-[22rem_minmax(0,1fr)]" : "lg:grid-cols-[minmax(0,1fr)_22rem]",
      )}
    >
      <div className={kolom("kiri")}>{kiri}</div>
      <div className={kolom("kanan")}>{kanan}</div>
    </div>
  );
}
