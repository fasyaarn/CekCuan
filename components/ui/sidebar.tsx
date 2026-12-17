"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { TandaLogo } from "@/components/logo";
import { KeteranganSamping, kelasSamping } from "./samping";
import { DAFTAR_TAB, type IdTab, type PropsTab } from "./tab";

type Dasar = PropsTab["dasar"];

/** Halaman isian tidak punya tab sendiri; ikon induknya yang menyala. */
const CAKUPAN: Record<IdTab, string[]> = {
  beranda: ["/catat"],
  harga: [],
  simulasi: [],
  usaha: ["/menu", "/bahan", "/biaya", "/kanal", "/etalase"],
};

/**
 * Kerangka area aplikasi. Di desktop: bingkai biru tua berisi sidebar ikon dan panel putih.
 * Di HP dan tablet navigasinya TabBawah, dan panelnya mengisi layar.
 */
export function DenganSidebar({ dasar, bawah, children }: { dasar: Dasar; bawah: ReactNode; children: ReactNode }) {
  return (
    <div className="flex flex-1 bg-nila-tua lg:p-3">
      <aside className="sticky top-3 hidden h-[calc(100dvh-1.5rem)] w-[4.5rem] shrink-0 flex-col items-center gap-8 py-2 lg:flex">
        <Link href="/" aria-label="CekCuan, halaman depan" className="rounded-kontrol focus-visible:outline-white">
          <TandaLogo ukuran={44} terang />
        </Link>
        {/* Alamat halaman ber-id baru diketahui saat dibuka, jadi penanda aktifnya menyusul. */}
        <Suspense fallback={<Menu dasar={dasar} alamat="" />}>
          <MenuAktif dasar={dasar} />
        </Suspense>
        <div className="mt-auto">{bawah}</div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col bg-kertas lg:rounded-[2rem]">{children}</div>
    </div>
  );
}

function MenuAktif({ dasar }: { dasar: Dasar }) {
  return <Menu dasar={dasar} alamat={usePathname()} />;
}

function Menu({ dasar, alamat }: { dasar: Dasar; alamat: string }) {
  const di = (jalur: string) => alamat === dasar + jalur || alamat.startsWith(`${dasar}${jalur}/`);
  return (
    <nav aria-label="Menu utama">
      <ul className="flex flex-col gap-2">
        {DAFTAR_TAB.map(({ id, label, jalur, Ikon }) => {
          const aktif = jalur === "" ? alamat === dasar || CAKUPAN[id].some(di) : di(jalur) || CAKUPAN[id].some(di);
          return (
            <li key={id}>
              <Link href={dasar + jalur} aria-current={aktif ? "page" : undefined} aria-label={label} className={kelasSamping(aktif)}>
                <KeteranganSamping label={label}>
                  <Ikon ukuran={22} />
                </KeteranganSamping>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
