import type { ButtonHTMLAttributes } from "react";
import { gabung } from "./gabung";

export type VarianTombol = "utama" | "kedua" | "hantu" | "bahaya";
export type UkuranTombol = "normal" | "kecil";

const varian: Record<VarianTombol, string> = {
  utama: "bg-nila text-white hover:bg-nila-tua active:bg-nila-tua",
  kedua: "bg-permukaan text-nila border border-garis-tegas hover:border-nila hover:bg-nila-muda",
  hantu: "text-nila hover:bg-nila-muda",
  bahaya: "bg-permukaan text-merah border border-merah/40 hover:bg-merah-muda",
};

const ukuran: Record<UkuranTombol, string> = {
  normal: "h-12 px-5 text-base", // 48px: nyaman untuk jempol
  kecil: "h-10 px-4 text-sm",
};

/**
 * Kelas tombol. Pakai juga untuk <Link> yang tampil seperti tombol:
 *   <Link href="/demo" className={kelasTombol()}>Coba demo</Link>
 */
export function kelasTombol(
  v: VarianTombol = "utama",
  u: UkuranTombol = "normal",
  penuh = false,
): string {
  return gabung(
    "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-kontrol font-semibold",
    "transition-colors disabled:pointer-events-none disabled:opacity-50",
    varian[v],
    ukuran[u],
    // Tombol penuh boleh menyusut, supaya muat di sebelah tombol lain (mis. Batal).
    penuh ? "w-full min-w-0 shrink" : "shrink-0",
  );
}

export interface PropsTombol extends ButtonHTMLAttributes<HTMLButtonElement> {
  varian?: VarianTombol;
  ukuran?: UkuranTombol;
  /** Lebar penuh, untuk aksi utama di layar HP. */
  penuh?: boolean;
}

export function Tombol({
  varian: v = "utama",
  ukuran: u = "normal",
  penuh = false,
  className,
  type = "button",
  ...props
}: PropsTombol) {
  return <button type={type} className={gabung(kelasTombol(v, u, penuh), className)} {...props} />;
}
