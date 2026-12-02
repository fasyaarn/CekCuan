import Link from "next/link";
import type { ReactNode } from "react";
import { IkonKembali } from "./ikon";

/**
 * Kerangka satu layar aplikasi, mobile-first:
 *
 *   ┌───────────────────────┐
 *   │ ‹  Judul              │  kepala (tombol kembali opsional)
 *   │    keterangan         │
 *   ├───────────────────────┤
 *   │ konten (maks 28rem)   │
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
  children,
}: {
  judul: ReactNode;
  keterangan?: ReactNode;
  /** href tombol kembali. Kosongkan untuk halaman paling atas. */
  kembaliKe?: string;
  aksiBawah?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <header className="mx-auto flex w-full max-w-md items-start gap-2 px-4 pt-5 pb-4">
        {kembaliKe && (
          <Link
            href={kembaliKe}
            aria-label="Kembali"
            className="-ml-2 inline-flex size-10 shrink-0 items-center justify-center rounded-full text-tinta hover:bg-nila-muda"
          >
            <IkonKembali ukuran={22} />
          </Link>
        )}
        <div className="min-w-0 pt-1">
          <h1 className="text-2xl font-extrabold leading-tight tracking-tight">{judul}</h1>
          {keterangan && <p className="mt-1 text-sm text-tinta-redup">{keterangan}</p>}
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-4 px-4 pb-8">{children}</main>

      {aksiBawah && (
        <div className="sticky bottom-0 border-t border-garis bg-kertas/95 backdrop-blur-sm">
          <div className="mx-auto w-full max-w-md px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            {aksiBawah}
          </div>
        </div>
      )}
    </div>
  );
}
