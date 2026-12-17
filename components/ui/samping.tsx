import Link from "next/link";
import type { ComponentType, ReactNode } from "react";
import { gabung } from "./gabung";
import type { IkonProps } from "./ikon";

/*
 * Bagian sidebar yang tanpa hook, supaya layout (server) bisa memakainya langsung.
 * Sidebar sendiri ada di sidebar.tsx, yang harus client karena membaca alamat halaman.
 */

const kelasIkon =
  "group relative flex size-12 items-center justify-center rounded-kontrol transition-colors duration-200 focus-visible:outline-white";

export const kelasSamping = (aktif = false) =>
  gabung(kelasIkon, aktif ? "bg-nila text-white" : "text-nila-sedang hover:bg-nila hover:text-white");

/** Ikon dengan nama yang muncul sebagai keterangan di sebelahnya saat disorot atau difokus. */
export function KeteranganSamping({ label, children }: { label: string; children: ReactNode }) {
  return (
    <>
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-full z-30 ml-3 hidden rounded-kontrol bg-kertas px-3 py-1.5 text-sm font-semibold whitespace-nowrap text-tinta shadow-[0_8px_20px_-6px_rgb(13_71_161/0.35)] group-hover:block group-focus-visible:block"
      >
        {label}
      </span>
    </>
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
