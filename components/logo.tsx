import Image from "next/image";
import { gabung } from "@/components/ui/gabung";

/**
 * Simbol CekCuan: warung (UMKM) + centang dan panah naik (cek & cuan).
 * Gambarnya public/logo-cekcuan.png, dari konsep logo resmi; ikon aplikasi dibuat dari file yang sama.
 * Selalu di dalam kotak putih membulat, supaya warnanya tetap terbaca di atas bidang biru.
 */
export function TandaLogo({ ukuran = 28, className }: { ukuran?: number; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={gabung("inline-flex shrink-0 items-center justify-center rounded-[28%] bg-kertas", className)}
      style={{ width: ukuran, height: ukuran, padding: Math.round(ukuran * 0.1) }}
    >
      <Image src="/logo-cekcuan.png" alt="" width={364} height={269} className="h-auto w-full" priority={ukuran >= 40} />
    </span>
  );
}

/** Tulisan CekCuan seperti di logo: "Cek" tinta, "Cuan" biru. */
export function TulisanLogo({ className }: { className?: string }) {
  return (
    <span className={gabung("font-bold tracking-tight", className)}>
      Cek<span className="text-langit-tua">Cuan</span>
    </span>
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2 text-xl">
      <TandaLogo />
      <TulisanLogo />
    </span>
  );
}
