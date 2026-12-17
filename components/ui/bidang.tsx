import type { ReactNode } from "react";

/**
 * Pembungkus label + petunjuk + pesan galat untuk semua input.
 * Galat ditulis sebagai arahan: apa yang salah dan cara memperbaikinya.
 */
export function Bidang({
  id,
  label,
  petunjuk,
  galat,
  children,
}: {
  id: string;
  label: ReactNode;
  petunjuk?: ReactNode;
  galat?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      {children}
      {galat ? (
        <p id={`${id}-galat`} className="text-sm font-medium text-merah">
          {galat}
        </p>
      ) : petunjuk ? (
        <p id={`${id}-petunjuk`} className="text-sm text-tinta-redup">
          {petunjuk}
        </p>
      ) : null}
    </div>
  );
}

/** id elemen keterangan yang sedang tampil, untuk aria-describedby. */
export function idKeterangan(id: string, petunjuk?: ReactNode, galat?: ReactNode) {
  if (galat) return `${id}-galat`;
  if (petunjuk) return `${id}-petunjuk`;
  return undefined;
}

/** Kelas kotak input bersama. */
export const kelasKotakInput =
  "flex h-12 items-center rounded-kontrol bg-[var(--isi-input,var(--color-permukaan))] transition-shadow focus-within:ring-2 focus-within:ring-nila-tua";
