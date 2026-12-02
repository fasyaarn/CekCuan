import type { HTMLAttributes, ReactNode } from "react";
import { gabung } from "./gabung";

export interface PropsKartu extends HTMLAttributes<HTMLElement> {
  judul?: ReactNode;
  /** Teks kecil di bawah judul. */
  keterangan?: ReactNode;
  /** Elemen di kanan judul, mis. badge status atau tombol kecil. */
  aksi?: ReactNode;
}

/** Wadah konten. Pakai garis tepi, bukan bayangan. */
export function Kartu({ judul, keterangan, aksi, className, children, ...props }: PropsKartu) {
  return (
    <section
      className={gabung("rounded-kartu border border-garis bg-permukaan p-4 sm:p-5", className)}
      {...props}
    >
      {(judul || aksi) && (
        <header className="mb-3 flex items-start justify-between gap-3">
          <div className="min-w-0">
            {judul && <h2 className="text-lg font-bold leading-snug">{judul}</h2>}
            {keterangan && <p className="mt-0.5 text-sm text-tinta-redup">{keterangan}</p>}
          </div>
          {aksi && <div className="shrink-0">{aksi}</div>}
        </header>
      )}
      {children}
    </section>
  );
}
