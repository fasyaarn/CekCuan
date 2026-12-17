import type { Rupiah as TipeRupiah } from "@/lib/types";
import { formatAngka } from "@/lib/format";
import { gabung } from "./gabung";

export type UkuranRupiah = "biasa" | "sedang" | "besar";

const ukuran: Record<UkuranRupiah, { angka: string; rp: string }> = {
  // biasa: ikut ukuran teks di sekitarnya, aman dipakai di tengah kalimat
  // :where() supaya warna dari className (mis. text-merah) selalu menang
  biasa: { angka: "font-semibold [:where(&)]:text-tinta", rp: "text-[0.75em] font-semibold" },
  sedang: { angka: "text-2xl font-semibold tracking-tight", rp: "text-sm font-semibold" },
  besar: { angka: "text-5xl font-semibold tracking-tight", rp: "text-lg font-bold" },
};

/**
 * Angka rupiah: "Rp" kecil dan redup, angkanya yang menonjol.
 * Ini elemen paling khas CekCuan, jadi pakai untuk semua angka uang di layar.
 * Pembaca layar membaca utuh, mis. "Rp20.625".
 */
export function Rupiah({
  nilai,
  ukuran: u = "biasa",
  className,
}: {
  nilai: TipeRupiah;
  ukuran?: UkuranRupiah;
  className?: string;
}) {
  const minus = nilai < 0;
  const { angka, rp } = ukuran[u];
  return (
    <span className={gabung("inline-flex items-baseline tabular-nums", angka, className)}>
      {minus && <span aria-hidden="true">−</span>}
      <span className={gabung("mr-0.5 text-tinta-redup", rp)} aria-hidden="true">
        Rp
      </span>
      <span aria-hidden="true">{formatAngka(Math.abs(nilai))}</span>
      <span className="sr-only">{`${minus ? "minus " : ""}Rp${formatAngka(Math.abs(nilai))}`}</span>
    </span>
  );
}
