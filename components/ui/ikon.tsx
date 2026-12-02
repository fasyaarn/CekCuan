/**
 * Ikon buatan sendiri (aturan lomba: ikon disediakan sendiri).
 * Semua 24×24, garis mengikuti warna teks (currentColor).
 */
import type { SVGProps } from "react";

type PropsIkon = SVGProps<SVGSVGElement> & { ukuran?: number };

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
