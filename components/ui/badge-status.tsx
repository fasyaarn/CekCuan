import type { StatusHarga } from "@/lib/types";
import { gabung } from "./gabung";
import { IkonCentang, IkonSeru, IkonSilang } from "./ikon";

/**
 * Status harga selalu tampil sebagai warna + ikon + kata,
 * supaya tetap terbaca oleh orang buta warna dan di layar HP yang redup.
 */
const gaya: Record<StatusHarga, { label: string; kelas: string; Ikon: typeof IkonCentang }> = {
  hijau: { label: "Aman", kelas: "bg-hijau-muda text-hijau", Ikon: IkonCentang },
  kuning: { label: "Tipis", kelas: "bg-kuning-muda text-kuning", Ikon: IkonSeru },
  merah: { label: "Rugi", kelas: "bg-merah-muda text-merah", Ikon: IkonSilang },
};

export const labelStatus: Record<StatusHarga, string> = {
  hijau: gaya.hijau.label,
  kuning: gaya.kuning.label,
  merah: gaya.merah.label,
};

export function BadgeStatus({ status, className }: { status: StatusHarga; className?: string }) {
  const { label, kelas, Ikon } = gaya[status];
  return (
    <span
      className={gabung(
        "inline-flex h-7 items-center gap-1 rounded-full pl-2 pr-3 text-sm font-bold transition-colors duration-200",
        kelas,
        className,
      )}
    >
      <Ikon ukuran={16} strokeWidth={3} />
      {label}
    </span>
  );
}
