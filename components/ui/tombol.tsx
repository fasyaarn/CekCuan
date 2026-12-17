import type { ButtonHTMLAttributes } from "react";
import { gabung } from "./gabung";

export type VarianTombol = "utama" | "kedua" | "hantu" | "bahaya" | "tinta";
export type UkuranTombol = "normal" | "kecil";

const varian: Record<VarianTombol, string> = {
  // Biru langit cerah dengan teks tinta gelap: kontras 6:1, tetap terbaca di bawah matahari.
  utama:
    "bg-langit text-tinta shadow-[0_6px_16px_-8px_rgb(23_103_168/0.45)] hover:brightness-105 active:translate-y-px active:brightness-95",
  kedua: "border-2 border-garis-tegas bg-kertas text-tinta hover:bg-langit-muda active:brightness-95",
  hantu: "text-langit-tua hover:bg-langit-muda",
  // Hanya di atas bidang biru langit (Kartu gelap), tempat tombol utama tidak akan terlihat.
  tinta: "bg-tinta text-kertas hover:brightness-125 active:translate-y-px",
  bahaya: "border-2 border-merah/30 bg-merah-muda text-merah hover:brightness-95 active:brightness-90",
};

const ukuran: Record<UkuranTombol, string> = {
  normal: "h-13 px-6 text-base", // 52px: nyaman untuk jempol, juga saat tangan basah
  kecil: "h-11 px-4 text-sm",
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
    "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold",
    "transition duration-150 disabled:pointer-events-none disabled:opacity-50",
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
