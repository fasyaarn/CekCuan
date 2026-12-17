import type { ComponentType, HTMLAttributes, ReactNode } from "react";
import { gabung } from "./gabung";
import type { IkonProps } from "./ikon";

export interface PropsKartu extends HTMLAttributes<HTMLElement> {
  judul?: ReactNode;
  /**
   * Penjelasan kartu. Supaya kartu tidak penuh teks, hanya dibaca pembaca layar;
   * tampil kalau kartunya tanpa judul atau tanpa isi lain (kartu pesan), atau dengan keteranganTampil.
   */
  keterangan?: ReactNode;
  /** Tampilkan keterangan di bawah judul, untuk angka yang harus selalu terlihat (mis. modal per porsi). */
  keteranganTampil?: boolean;
  /** Ikon duotone di kiri judul, untuk kartu yang mewakili satu bagian usaha (menu, biaya, kanal). */
  ikon?: ComponentType<IkonProps>;
  /** Elemen di kanan judul, mis. badge status atau tombol kecil. */
  aksi?: ReactNode;
  /** Kartu biru langit (stabilo), untuk satu angka yang paling penting di layar. Teksnya tetap tinta gelap. */
  gelap?: boolean;
}

/** Wadah konten: lembar kertas putih bergaris tepi biru langit, seperti halaman buku tulis. */
export function Kartu({
  judul,
  keterangan,
  keteranganTampil = false,
  ikon: Ikon,
  aksi,
  gelap = false,
  className,
  children,
  ...props
}: PropsKartu) {
  const keteranganSembunyi = Boolean(judul && children && !keteranganTampil);
  return (
    <section
      className={gabung(
        "rounded-kartu p-4 sm:p-6",
        // Di atas biru langit, teks pendukung digelapkan supaya kontrasnya tetap di atas 4,5:1.
        gelap
          ? "bg-langit text-tinta [--color-tinta-redup:#1d3f63] [--ikon-isi:var(--color-kertas)]"
          : "border-2 border-garis bg-kertas",
        className,
      )}
      {...props}
    >
      {(judul || aksi) && (
        <header className="mb-4 flex items-start justify-between gap-3">
          {Ikon && (
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-kontrol bg-langit-muda text-tinta [--ikon-isi:var(--color-kertas)]">
              <Ikon ukuran={24} />
            </span>
          )}
          <div className="min-w-0 flex-1">
            {judul && (
              <h2 className="text-lg font-semibold leading-snug text-balance">
                {judul}
              </h2>
            )}
            {keterangan && (
              <p className={keteranganSembunyi ? "sr-only" : "mt-0.5 text-sm text-tinta-redup"}>{keterangan}</p>
            )}
          </div>
          {aksi && <div className="shrink-0">{aksi}</div>}
        </header>
      )}
      {children}
    </section>
  );
}
