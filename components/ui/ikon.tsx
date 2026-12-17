/**
 * Ikon buatan sendiri (aturan lomba: ikon disediakan sendiri).
 * Semua 24×24, duotone: garis mengikuti warna teks (currentColor), bidang isinya biru langit muda.
 * Warna isi bisa diganti lewat variabel CSS --ikon-isi, mis. [--ikon-isi:var(--color-kertas)]
 * saat ikon berada di atas bidang biru langit.
 */
import type { ReactNode, SVGProps } from "react";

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
      strokeWidth={2}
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

/** Bidang isi duotone, digambar di bawah garis. */
function Isi({ children }: { children: ReactNode }) {
  return (
    <g stroke="none" style={{ fill: "var(--ikon-isi, var(--color-langit-muda))" }}>
      {children}
    </g>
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

export function IkonLanjut(props: PropsIkon) {
  return (
    <Svg {...props}>
      <path d="M9 5l7 7-7 7" />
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
      <Isi>
        <circle cx="12" cy="12" r="3.5" />
      </Isi>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
      <circle cx="12" cy="12" r="3" />
    </Svg>
  );
}

export function IkonMataTertutup(props: PropsIkon) {
  return (
    <Svg {...props}>
      <Isi>
        <circle cx="12" cy="12" r="3.5" />
      </Isi>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
      <circle cx="12" cy="12" r="3" />
      <path d="M4 4l16 16" />
    </Svg>
  );
}

/** Rumah dengan pintu. */
export function IkonBeranda(props: PropsIkon) {
  return (
    <Svg {...props}>
      <Isi>
        <path d="M4 11l8-6.5 8 6.5v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" />
      </Isi>
      <path d="M4 11l8-6.5 8 6.5v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" />
      <path d="M10 20v-5.5h4V20" />
    </Svg>
  );
}

/** Label harga, sama idenya dengan logo. */
export function IkonHarga(props: PropsIkon) {
  return (
    <Svg {...props}>
      <Isi>
        <path d="M4 12.8L12.3 4.5a1 1 0 0 1 .7-.3h5.8a1 1 0 0 1 1 1V11a1 1 0 0 1-.3.7L11.2 20a1 1 0 0 1-1.4 0L4 14.2a1 1 0 0 1 0-1.4z" />
      </Isi>
      <path d="M4 12.8L12.3 4.5a1 1 0 0 1 .7-.3h5.8a1 1 0 0 1 1 1V11a1 1 0 0 1-.3.7L11.2 20a1 1 0 0 1-1.4 0L4 14.2a1 1 0 0 1 0-1.4z" />
      <path d="M15.8 8.2h.01" strokeWidth={2.75} />
    </Svg>
  );
}

/** Penggeser: coba-coba angka. */
export function IkonSimulasi(props: PropsIkon) {
  return (
    <Svg {...props}>
      <Isi>
        <circle cx="13.5" cy="8" r="3" />
        <circle cx="10.5" cy="16" r="3" />
      </Isi>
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
      <Isi>
        <path d="M5.5 5.5a1 1 0 0 1 1-1H11v15H6.5a1 1 0 0 1-1-1z" />
      </Isi>
      <path d="M10 4.5H6.5a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1H10" />
      <path d="M15 8l4 4-4 4M19 12H9.5" />
    </Svg>
  );
}

/** Kepala dan bahu satu orang. */
export function IkonPengguna(props: PropsIkon) {
  return (
    <Svg {...props}>
      <Isi>
        <circle cx="12" cy="8.5" r="3.5" />
        <path d="M5 19.5c.6-3.6 3.4-5.5 7-5.5s6.4 1.9 7 5.5z" />
      </Isi>
      <circle cx="12" cy="8.5" r="3.5" />
      <path d="M5 19.5c.6-3.6 3.4-5.5 7-5.5s6.4 1.9 7 5.5" />
    </Svg>
  );
}

/** Warung dengan tenda. */
export function IkonUsaha(props: PropsIkon) {
  return (
    <Svg {...props}>
      <Isi>
        <path d="M5.5 12.5h13V19a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1z" />
      </Isi>
      <path d="M5.5 4.5h13l2 5a2.8 2.8 0 0 1-5.6 0 2.9 2.9 0 0 1-5.8 0 2.8 2.8 0 0 1-5.6 0z" />
      <path d="M5.5 12.5V19a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-6.5" />
      <path d="M10 20v-4h4v4" />
    </Svg>
  );
}

/** Nota bergaris: catat jualan. */
export function IkonCatat(props: PropsIkon) {
  return (
    <Svg {...props}>
      <Isi>
        <path d="M6 3.5h12a1 1 0 0 1 1 1v16l-2.5-1.5-2.25 1.5L12 19l-2.25 1.5L7.5 19 5 20.5v-16a1 1 0 0 1 1-1z" />
      </Isi>
      <path d="M6 3.5h12a1 1 0 0 1 1 1v16l-2.5-1.5-2.25 1.5L12 19l-2.25 1.5L7.5 19 5 20.5v-16a1 1 0 0 1 1-1z" />
      <path d="M8.5 8h7M8.5 11.5h7M8.5 15h4" />
    </Svg>
  );
}

/** Gembok: password. */
export function IkonKunci(props: PropsIkon) {
  return (
    <Svg {...props}>
      <Isi>
        <rect x="4.5" y="10.5" width="15" height="10" rx="2" />
      </Isi>
      <rect x="4.5" y="10.5" width="15" height="10" rx="2" />
      <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3M12 14.5v2" />
    </Svg>
  );
}

/** Mangkuk berasap: menu. */
export function IkonMenu(props: PropsIkon) {
  return (
    <Svg {...props}>
      <Isi>
        <path d="M3.5 12h17a8.5 8.5 0 0 1-17 0z" />
      </Isi>
      <path d="M3.5 12h17a8.5 8.5 0 0 1-17 0z" />
      <path d="M9 8.5c-.8-1 .8-2 0-3M12.5 8.5c-.8-1 .8-2 0-3M16 8.5c-.8-1 .8-2 0-3" />
    </Svg>
  );
}

/** Tas belanja: kanal jualan. */
export function IkonKanal(props: PropsIkon) {
  return (
    <Svg {...props}>
      <Isi>
        <path d="M5 8h14l-1 11.2a1 1 0 0 1-1 .8H7a1 1 0 0 1-1-.8z" />
      </Isi>
      <path d="M5 8h14l-1 11.2a1 1 0 0 1-1 .8H7a1 1 0 0 1-1-.8z" />
      <path d="M9 10.5V7a3 3 0 0 1 6 0v3.5" />
    </Svg>
  );
}

/** Api kompor: biaya tersembunyi. */
export function IkonBiaya(props: PropsIkon) {
  return (
    <Svg {...props}>
      <Isi>
        <path d="M12 3.5c.5 3 4.5 4.5 4.5 9.5a4.5 4.5 0 0 1-9 0c0-2.2 1.2-3.4 2-4.5.4 1.3 1 2 1.8 2.3C11 8.4 11.3 5.8 12 3.5z" />
      </Isi>
      <path d="M12 3.5c.5 3 4.5 4.5 4.5 9.5a4.5 4.5 0 0 1-9 0c0-2.2 1.2-3.4 2-4.5.4 1.3 1 2 1.8 2.3C11 8.4 11.3 5.8 12 3.5z" />
      <path d="M5 20.5h14" />
    </Svg>
  );
}

/** Etalase toko. */
export function IkonEtalase(props: PropsIkon) {
  return (
    <Svg {...props}>
      <Isi>
        <rect x="4" y="9" width="16" height="11" rx="1" />
      </Isi>
      <path d="M3.5 9h17M4 9V20h16V9" />
      <path d="M6 4.5h12l2.5 4.5h-17z" />
      <path d="M8 13h3v4H8zM14 13h3" />
    </Svg>
  );
}

/** Grafik naik: untung. */
export function IkonUntung(props: PropsIkon) {
  return (
    <Svg {...props}>
      <Isi>
        <path d="M4 18l5-5.5 3.5 3L20 7.5V19H4z" />
      </Isi>
      <path d="M4 18l5-5.5 3.5 3L20 7.5" />
      <path d="M15 7.5h5v5" />
    </Svg>
  );
}
