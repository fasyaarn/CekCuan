"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, Suspense, type ReactNode } from "react";
import { TandaLogo } from "@/components/logo";
import { KeteranganSamping, kelasSamping } from "./samping";
import { IkonCatat, IkonPengguna } from "./ikon";
import {
  CATAT,
  DAFTAR_TAB,
  type IdTab,
  type PropsTab,
} from "./tab";

type Dasar = PropsTab["dasar"];

/** Halaman isian tidak punya tab sendiri; ikon induknya yang menyala. */
const CAKUPAN: Record<IdTab, string[]> = {
  beranda: [],
  harga: [],
  simulasi: [],
  usaha: ["/menu", "/bahan", "/biaya", "/kanal", "/etalase"],
};

/**
 * Kerangka area aplikasi. Di desktop: bingkai biru langit berisi sidebar ikon dan panel meja.
 * Di HP dan tablet navigasinya TabBawah, dan panelnya mengisi layar.
 */
export function DenganSidebar({
  dasar,
  akun = false,
  bawah,
  children,
}: {
  dasar: Dasar;
  /** Tampilkan menu Akun (pengaturan akun) di bawah menu utama. Hanya untuk yang sudah login. */
  akun?: boolean;
  bawah?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-1 bg-meja lg:bg-langit lg:p-3">
      <aside className="sticky top-3 hidden h-[calc(100dvh-1.5rem)] w-[4.5rem] shrink-0 flex-col items-center gap-8 py-2 lg:flex">
        {/* Di dalam aplikasi, logo kembali ke Beranda, bukan ke halaman depan. */}
        <Link
          href={dasar}
          aria-label="CekCuan, Beranda"
          className="rounded-kontrol focus-visible:outline-tinta"
        >
          <TandaLogo ukuran={48} className="shadow-[0_6px_14px_-8px_rgb(11_37_69/0.6)]" />
        </Link>
        {/* Alamat halaman ber-id baru diketahui saat dibuka, jadi penanda aktifnya menyusul. */}
        <Suspense fallback={<Menu dasar={dasar} alamat="" akun={akun} />}>
          <MenuAktif dasar={dasar} akun={akun} />
        </Suspense>
        {bawah && <div className="mt-auto">{bawah}</div>}
      </aside>
      <div className="flex min-w-0 flex-1 flex-col bg-meja lg:rounded-[2rem]">
        {children}
      </div>
    </div>
  );
}

function MenuAktif({ dasar, akun }: { dasar: Dasar; akun: boolean }) {
  return <Menu dasar={dasar} alamat={usePathname()} akun={akun} />;
}

function Menu({ dasar, alamat, akun }: { dasar: Dasar; alamat: string; akun: boolean }) {
  const di = (jalur: string) =>
    alamat === dasar + jalur || alamat.startsWith(`${dasar}${jalur}/`);
  return (
    <nav aria-label="Menu utama">
      <ul className="flex flex-col gap-2">
        {DAFTAR_TAB.map(({ id, label, jalur, Ikon }, i) => {
          const aktif =
            jalur === ""
              ? alamat === dasar || CAKUPAN[id].some(di)
              : di(jalur) || CAKUPAN[id].some(di);
          return (
            <Fragment key={id}>
              {i === 2 && (
                <li>
                  <Link
                    href={dasar + CATAT.jalur}
                    aria-label={CATAT.label}
                    aria-current={di(CATAT.jalur) ? "page" : undefined}
                    className={kelasSamping(di(CATAT.jalur))}
                  >
                    <KeteranganSamping label={CATAT.label}>
                      <IkonCatat ukuran={22} />
                    </KeteranganSamping>
                  </Link>
                </li>
              )}
              <li>
                <Link
                  href={dasar + jalur}
                  aria-current={aktif ? "page" : undefined}
                  aria-label={label}
                  className={kelasSamping(aktif)}
                >
                  <KeteranganSamping label={label}>
                    <Ikon ukuran={22} />
                  </KeteranganSamping>
                </Link>
              </li>
            </Fragment>
          );
        })}
        {akun && (
          // Dipisah garis: pengaturan akun, bukan pekerjaan harian.
          <li className="mt-2 border-t-2 border-tinta/15 pt-4">
            <Link
              href={`${dasar}/akun`}
              aria-label="Akun"
              aria-current={di("/akun") ? "page" : undefined}
              className={kelasSamping(di("/akun"))}
            >
              <KeteranganSamping label="Akun">
                <IkonPengguna ukuran={22} />
              </KeteranganSamping>
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
}
