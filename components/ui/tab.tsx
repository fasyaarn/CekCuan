import Link from "next/link";
import { Fragment } from "react";
import { gabung } from "./gabung";
import {
  IkonBeranda,
  IkonCatat,
  IkonHarga,
  IkonSimulasi,
  IkonUsaha,
} from "./ikon";

export type IdTab = "beranda" | "harga" | "simulasi" | "usaha";

/** Navigasi utama. `dasar`: awalan link, "/app" untuk akun atau "/demo" untuk mode demo. */
export interface PropsTab {
  dasar: "/app" | "/demo";
  aktif: IdTab;
}

export const DAFTAR_TAB: {
  id: IdTab;
  label: string;
  jalur: string;
  Ikon: typeof IkonBeranda;
}[] = [
  { id: "beranda", label: "Beranda", jalur: "", Ikon: IkonBeranda },
  { id: "harga", label: "Harga", jalur: "/harga", Ikon: IkonHarga },
  { id: "simulasi", label: "Simulasi", jalur: "/simulasi", Ikon: IkonSimulasi },
  { id: "usaha", label: "Usaha", jalur: "/usaha", Ikon: IkonUsaha },
];

/** Pekerjaan harian paling sering: punya tombol bulat sendiri di tengah navigasi. */
export const CATAT = { label: "Catat jualan", jalur: "/catat" } as const;

/** Lingkaran biru tua untuk tombol Catat, beda dari tab lain. Dipakai juga di sidebar. */
export const kelasBulatCatat =
  "inline-flex items-center justify-center rounded-full bg-tinta text-kertas [--ikon-isi:var(--color-langit)] shadow-[0_8px_18px_-8px_rgb(11_37_69/0.7)] transition-transform duration-150 active:scale-95";

/** HP dan tablet: menempel di bawah layar, dalam jangkauan jempol. Catat jualan di tengah. */
export function TabBawah({ dasar, aktif }: PropsTab) {
  return (
    <nav
      aria-label="Menu utama"
      className="sticky bottom-0 z-10 border-t-2 border-garis bg-kertas pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <ul className="mx-auto grid max-w-md grid-cols-5 px-1">
        {DAFTAR_TAB.map(({ id, label, jalur, Ikon }, i) => (
          <Fragment key={id}>
            {i === 2 && (
              <li>
                <Link
                  href={dasar + CATAT.jalur}
                  aria-label={CATAT.label}
                  className="flex min-h-16 flex-col items-center justify-end gap-0.5 rounded-kontrol pb-1.5 text-sm font-semibold text-tinta"
                >
                  {/* Menonjol ke atas garis tab, dengan cincin kertas supaya terpisah dari isi halaman. */}
                  <span
                    className={gabung(
                      kelasBulatCatat,
                      "-mt-6 size-14 border-4 border-kertas",
                    )}
                  >
                    <IkonCatat ukuran={24} />
                  </span>
                  Catat
                </Link>
              </li>
            )}
            <li>
              <Link
                href={dasar + jalur}
                aria-current={id === aktif ? "page" : undefined}
                className={gabung(
                  "flex min-h-16 flex-col items-center justify-center gap-0.5 rounded-kontrol text-sm",
                  id === aktif
                    ? "font-bold text-tinta"
                    : "font-medium text-tinta-redup",
                )}
              >
                <span
                  className={gabung(
                    "inline-flex h-8 w-14 items-center justify-center rounded-full transition-colors duration-200",
                    id === aktif &&
                      "bg-langit [--ikon-isi:var(--color-kertas)]",
                  )}
                >
                  <Ikon ukuran={24} />
                </span>
                {label}
              </Link>
            </li>
          </Fragment>
        ))}
      </ul>
    </nav>
  );
}
