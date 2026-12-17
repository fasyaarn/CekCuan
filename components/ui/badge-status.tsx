import type { StatusHarga } from "@/lib/types";
import { gabung } from "./gabung";
import { IkonCentang, IkonSeru, IkonSilang } from "./ikon";

/**
 * Status harga selalu tampil sebagai warna + ikon + kata,
 * supaya tetap terbaca oleh orang buta warna dan di layar HP yang redup.
 * Bentuknya seperti cap stempel: garis tepi tegas, mudah dikenali di bawah sinar matahari.
 */
const gaya: Record<StatusHarga, { label: string; kelas: string; Ikon: typeof IkonCentang }> = {
  hijau: { label: "Aman", kelas: "border-hijau/50 bg-hijau-muda text-hijau", Ikon: IkonCentang },
  kuning: { label: "Tipis", kelas: "border-kuning/50 bg-kuning-muda text-kuning", Ikon: IkonSeru },
  merah: { label: "Rugi", kelas: "border-merah/50 bg-merah-muda text-merah", Ikon: IkonSilang },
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
        "inline-flex h-8 items-center gap-1 rounded-full border-2 pl-2 pr-3 text-sm font-bold transition-colors duration-200",
        kelas,
        className,
      )}
    >
      <Ikon ukuran={16} strokeWidth={3} />
      {label}
    </span>
  );
}
