import Link from "next/link";
import type { ComponentType, ReactNode } from "react";
import { gabung } from "./gabung";
import type { IkonProps } from "./ikon";

/*
 * Bagian sidebar yang tanpa hook, supaya layout (server) bisa memakainya langsung.
 * Sidebar sendiri ada di sidebar.tsx, yang harus client karena membaca alamat halaman.
 */

const kelasIkon =
  "group relative flex size-12 items-center justify-center rounded-kontrol transition-colors duration-200 focus-visible:outline-tinta";

export const kelasSamping = (aktif = false) =>
  gabung(
    kelasIkon,
    aktif
      ? "bg-kertas text-tinta shadow-[0_6px_14px_-8px_rgb(11_37_69/0.6)]"
      : "text-tinta [--ikon-isi:var(--color-langit-muda)] hover:bg-kertas/50",
  );

/** Ikon dengan nama yang muncul sebagai keterangan di sebelahnya saat disorot atau difokus. */
export function KeteranganSamping({ label, children }: { label: string; children: ReactNode }) {
  return (
    <>
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-full z-30 ml-3 hidden rounded-kontrol bg-tinta px-3 py-1.5 text-sm font-semibold whitespace-nowrap text-kertas shadow-[0_8px_20px_-6px_rgb(11_37_69/0.35)] group-hover:block group-focus-visible:block"
      >
        {label}
      </span>
    </>
  );
}

/** Ikon bulat di kanan kepala halaman, untuk HP dan tablet (di desktop sudah ada di sidebar). */
export function TautanKepala({ href, label, Ikon }: { href: string; label: string; Ikon: ComponentType<IkonProps> }) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="inline-flex size-11 items-center justify-center rounded-full border-2 border-garis bg-kertas text-tinta hover:border-langit lg:hidden"
    >
      <Ikon ukuran={22} />
    </Link>
  );
}

/** Tautan berikon di bagian bawah sidebar. */
export function TautanSamping({ href, label, Ikon }: { href: string; label: string; Ikon: ComponentType<IkonProps> }) {
  return (
    <Link href={href} aria-label={label} className={kelasSamping()}>
      <KeteranganSamping label={label}>
        <Ikon ukuran={22} />
      </KeteranganSamping>
    </Link>
  );
}
