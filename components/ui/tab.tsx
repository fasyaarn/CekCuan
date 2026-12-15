import Link from "next/link";
import { Logo } from "@/components/logo";
import { gabung } from "./gabung";
import { IkonBeranda, IkonHarga, IkonSimulasi, IkonUsaha } from "./ikon";

export type IdTab = "beranda" | "harga" | "simulasi" | "usaha";

/** Navigasi utama. `dasar`: awalan link, "/app" untuk akun atau "/demo" untuk mode demo. */
export interface PropsTab {
  dasar: "/app" | "/demo";
  aktif: IdTab;
}

const DAFTAR: { id: IdTab; label: string; jalur: string; Ikon: typeof IkonBeranda }[] = [
  { id: "beranda", label: "Beranda", jalur: "", Ikon: IkonBeranda },
  { id: "harga", label: "Harga", jalur: "/harga", Ikon: IkonHarga },
  { id: "simulasi", label: "Simulasi", jalur: "/simulasi", Ikon: IkonSimulasi },
  { id: "usaha", label: "Usaha", jalur: "/usaha", Ikon: IkonUsaha },
];

/** HP: menempel di bawah layar, dalam jangkauan jempol. */
export function TabBawah({ dasar, aktif }: PropsTab) {
  return (
    <nav
      aria-label="Menu utama"
      className="sticky bottom-0 z-10 border-t border-garis bg-permukaan pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className="mx-auto grid max-w-md grid-cols-4 px-2">
        {DAFTAR.map(({ id, label, jalur, Ikon }) => (
          <li key={id}>
            <Link
              href={dasar + jalur}
              aria-current={id === aktif ? "page" : undefined}
              className={gabung(
                "flex min-h-16 flex-col items-center justify-center gap-0.5 rounded-kontrol text-sm",
                id === aktif ? "font-bold text-nila" : "font-medium text-tinta-redup",
              )}
            >
              <span
                className={gabung(
                  "inline-flex h-7 w-14 items-center justify-center rounded-full transition-colors duration-200",
                  id === aktif && "bg-nila-muda",
                )}
              >
                <Ikon ukuran={22} />
              </span>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Desktop: bilah di atas halaman, sejajar dengan logo. `wadah` = kelas lebar halaman. */
export function TabAtas({ dasar, aktif, wadah }: PropsTab & { wadah: string }) {
  return (
    <div className="hidden border-b border-garis bg-permukaan md:block">
      <div className={gabung(wadah, "flex h-16 items-center justify-between gap-6")}>
        <Link href="/" aria-label="CekCuan, halaman depan" className="rounded-kontrol">
          <Logo />
        </Link>
        <nav aria-label="Menu utama">
          <ul className="flex gap-1">
            {DAFTAR.map(({ id, label, jalur, Ikon }) => (
              <li key={id}>
                <Link
                  href={dasar + jalur}
                  aria-current={id === aktif ? "page" : undefined}
                  className={gabung(
                    "inline-flex h-11 items-center gap-2 rounded-kontrol px-3.5 text-base transition-colors duration-200",
                    id === aktif
                      ? "bg-nila-muda font-bold text-nila"
                      : "font-medium text-tinta-redup hover:bg-kertas hover:text-tinta",
                  )}
                >
                  <Ikon ukuran={20} />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
