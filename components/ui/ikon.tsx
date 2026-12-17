/**
 * Ikon buatan sendiri (aturan lomba: ikon disediakan sendiri).
 * Semua 24×24, garis mengikuti warna teks (currentColor).
 */
import type { SVGProps } from "react";

type PropsIkon = SVGProps<SVGSVGElement> & { ukuran?: number };
export type IkonProps = PropsIkon;

function Svg({ ukuran = 20, children, ...props }: PropsIkon) {
  return (
    <svg
      width={ukuran}
      height={ukuran}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export function IkonCentang(props: PropsIkon) {
  return (
    <Svg {...props}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </Svg>
  );
}

export function IkonSeru(props: PropsIkon) {
  return (
    <Svg {...props}>
      <path d="M12 5v9" />
      <path d="M12 19h.01" />
    </Svg>
  );
}

export function IkonSilang(props: PropsIkon) {
  return (
    <Svg {...props}>
      <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
    </Svg>
  );
}

export function IkonKembali(props: PropsIkon) {
  return (
    <Svg {...props}>
      <path d="M15 5l-7 7 7 7" />
    </Svg>
  );
}

export function IkonBuka(props: PropsIkon) {
  return (
    <Svg {...props}>
      <path d="M6 9l6 6 6-6" />
    </Svg>
  );
}

export function IkonTambah(props: PropsIkon) {
  return (
    <Svg {...props}>
      <path d="M12 5v14M5 12h14" />
    </Svg>
  );
}

export function IkonMata(props: PropsIkon) {
  return (
    <Svg {...props}>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
      <circle cx="12" cy="12" r="3" />
    </Svg>
  );
}

export function IkonMataTertutup(props: PropsIkon) {
  return (
    <Svg {...props}>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
      <circle cx="12" cy="12" r="3" />
      <path d="M4 4l16 16" />
    </Svg>
  );
}

export function IkonBeranda(props: PropsIkon) {
  return (
    <Svg {...props}>
      <path d="M4 11l8-6.5 8 6.5v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" />
      <path d="M10 20v-5.5h4V20" />
    </Svg>
  );
}

/** Label harga, sama idenya dengan logo. */
export function IkonHarga(props: PropsIkon) {
  return (
    <Svg {...props}>
      <path d="M4 12.8L12.3 4.5a1 1 0 0 1 .7-.3h5.8a1 1 0 0 1 1 1V11a1 1 0 0 1-.3.7L11.2 20a1 1 0 0 1-1.4 0L4 14.2a1 1 0 0 1 0-1.4z" />
      <path d="M15.8 8.2h.01" />
    </Svg>
  );
}

/** Penggeser: coba-coba angka. */
export function IkonSimulasi(props: PropsIkon) {
  return (
    <Svg {...props}>
      <path d="M4 8h7M16 8h4M4 16h4M13 16h7" />
      <circle cx="13.5" cy="8" r="2.5" />
      <circle cx="10.5" cy="16" r="2.5" />
    </Svg>
  );
}

/** Panah keluar dari pintu. */
export function IkonKeluar(props: PropsIkon) {
  return (
    <Svg {...props}>
      <path d="M10 4.5H6.5a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1H10" />
      <path d="M15 8l4 4-4 4M19 12H9.5" />
    </Svg>
  );
}

/** Kepala dan bahu satu orang. */
export function IkonPengguna(props: PropsIkon) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="8.5" r="3.5" />
      <path d="M5 19.5c.6-3.6 3.4-5.5 7-5.5s6.4 1.9 7 5.5" />
    </Svg>
  );
}

/** Warung dengan tenda. */
export function IkonUsaha(props: PropsIkon) {
  return (
    <Svg {...props}>
      <path d="M5.5 4.5h13l2 5a2.8 2.8 0 0 1-5.6 0 2.9 2.9 0 0 1-5.8 0 2.8 2.8 0 0 1-5.6 0z" />
      <path d="M5.5 12.5V19a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-6.5" />
    </Svg>
  );
}
