import type { ReactNode } from "react";

/**
 * Pembungkus label + petunjuk + pesan galat untuk semua input.
 * Galat ditulis sebagai arahan: apa yang salah dan cara memperbaikinya, dan selalu tampil.
 * Petunjuk berupa teks biasa hanya dibaca pembaca layar, supaya form tidak penuh teks;
 * petunjuk berisi angka (JSX) tetap tampil.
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
  const petunjukSembunyi = typeof petunjuk === "string";
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-base font-semibold">
        {label}
      </label>
      {children}
      {galat ? (
        <p id={`${id}-galat`} className="text-sm font-medium text-merah">
          {galat}
        </p>
      ) : petunjuk ? (
        <p id={`${id}-petunjuk`} className={petunjukSembunyi ? "sr-only" : "text-sm text-tinta-redup"}>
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
  "flex h-13 items-center rounded-kontrol border-2 border-garis-tegas bg-kertas transition-[border-color,box-shadow] duration-150 hover:border-langit focus-within:border-langit-tua focus-within:ring-4 focus-within:ring-langit/30";
