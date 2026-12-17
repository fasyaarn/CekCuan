import type { HTMLAttributes, ReactNode } from "react";
import { gabung } from "./gabung";

export interface PropsKartu extends HTMLAttributes<HTMLElement> {
  judul?: ReactNode;
  /** Teks kecil di bawah judul. */
  keterangan?: ReactNode;
  /** Elemen di kanan judul, mis. badge status atau tombol kecil. */
  aksi?: ReactNode;
  /** Kartu biru tua dengan teks putih, untuk satu angka yang paling penting di layar. */
  gelap?: boolean;
}

/** Wadah konten. Bidang berwarna, tanpa garis tepi dan tanpa bayangan. */
export function Kartu({ judul, keterangan, aksi, gelap = false, className, children, ...props }: PropsKartu) {
  return (
    <section
      className={gabung(
        "rounded-kartu p-4 sm:p-5",
        // Isi input di dalam kartu putih supaya terbaca di atas biru muda; kartu gelap menukar warna teksnya.
        gelap
          ? "bg-nila-tua text-white [--color-tinta-redup:var(--color-nila-sedang)] [--color-tinta:var(--color-kertas)]"
          : "bg-permukaan [--isi-input:var(--color-kertas)]",
        className,
      )}
      {...props}
    >
      {(judul || aksi) && (
        <header className="mb-3 flex items-start justify-between gap-3">
          <div className="min-w-0">
            {judul && <h2 className="text-lg font-semibold leading-snug">{judul}</h2>}
            {keterangan && <p className="mt-0.5 text-sm text-tinta-redup">{keterangan}</p>}
          </div>
          {aksi && <div className="shrink-0">{aksi}</div>}
        </header>
      )}
      {children}
    </section>
  );
}
