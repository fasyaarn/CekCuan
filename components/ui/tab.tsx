import Link from "next/link";
import { gabung } from "./gabung";
import { IkonBeranda, IkonHarga, IkonSimulasi, IkonUsaha } from "./ikon";

export type IdTab = "beranda" | "harga" | "simulasi" | "usaha";

/** Navigasi utama. `dasar`: awalan link, "/app" untuk akun atau "/demo" untuk mode demo. */
export interface PropsTab {
  dasar: "/app" | "/demo";
  aktif: IdTab;
}

export const DAFTAR_TAB: { id: IdTab; label: string; jalur: string; Ikon: typeof IkonBeranda }[] = [
  { id: "beranda", label: "Beranda", jalur: "", Ikon: IkonBeranda },
  { id: "harga", label: "Harga", jalur: "/harga", Ikon: IkonHarga },
  { id: "simulasi", label: "Simulasi", jalur: "/simulasi", Ikon: IkonSimulasi },
  { id: "usaha", label: "Usaha", jalur: "/usaha", Ikon: IkonUsaha },
];

/** HP dan tablet: menempel di bawah layar, dalam jangkauan jempol. */
export function TabBawah({ dasar, aktif }: PropsTab) {
  return (
    <nav
      aria-label="Menu utama"
      className="sticky bottom-0 z-10 bg-nila-tua pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <ul className="mx-auto grid max-w-md grid-cols-4 px-2">
        {DAFTAR_TAB.map(({ id, label, jalur, Ikon }) => (
          <li key={id}>
            <Link
              href={dasar + jalur}
              aria-current={id === aktif ? "page" : undefined}
              className={gabung(
                "flex min-h-16 flex-col items-center justify-center gap-0.5 rounded-kontrol text-sm",
                id === aktif ? "font-bold text-white" : "font-medium text-nila-sedang",
              )}
            >
              <span
                className={gabung(
                  "inline-flex h-7 w-14 items-center justify-center rounded-full transition-colors duration-200",
                  id === aktif && "bg-nila",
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
