"use client";

import { useId, useState, type ReactNode, type SelectHTMLAttributes } from "react";
import { Tombol } from "@/components/ui";
import { Bidang, idKeterangan, kelasKotakInput } from "@/components/ui/bidang";
import { gabung } from "@/components/ui/gabung";

/** Select bergaya input. Native supaya ramah HP dan pembaca layar. */
export function Pilihan({
  label,
  petunjuk,
  galat,
  children,
  className,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & { label: ReactNode; petunjuk?: ReactNode; galat?: ReactNode }) {
  const id = useId();
  return (
    <Bidang id={id} label={label} petunjuk={petunjuk} galat={galat}>
      <div className={gabung(kelasKotakInput, "relative", galat ? "border-merah" : "border-garis-tegas")}>
        <select
          id={id}
          aria-invalid={galat ? true : undefined}
          aria-describedby={idKeterangan(id, petunjuk, galat)}
          className={gabung(
            "h-full w-full min-w-0 cursor-pointer appearance-none rounded-kontrol bg-transparent pr-10 pl-3.5 text-base outline-none",
            className,
          )}
          {...props}
        >
          {children}
        </select>
        <svg
          width={18}
          height={18}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.25}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="pointer-events-none absolute right-3.5 text-tinta-redup"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </div>
    </Bidang>
  );
}

/**
 * Setelah simpan gagal: pindah ke isian salah yang pertama.
 * Tombol simpan menempel di bawah layar, jadi pesan galatnya bisa tidak terlihat.
 */
export function fokusGalatPertama() {
  requestAnimationFrame(() => {
    const el = document.querySelector<HTMLElement>('main [aria-invalid="true"], main [data-galat]');
    if (!el) return;
    el.scrollIntoView({ block: "center", behavior: "smooth" });
    if (el.matches("input, select")) el.focus({ preventScroll: true });
  });
}

/** Konfirmasi hapus sebaris, tanpa modal. */
export function KonfirmasiHapus({
  pertanyaan,
  labelTombol,
  labelYakin,
  sibuk = false,
  onHapus,
}: {
  pertanyaan: string;
  labelTombol: string;
  labelYakin: string;
  sibuk?: boolean;
  onHapus: () => void;
}) {
  const [yakin, setYakin] = useState(false);
  if (!yakin) {
    return (
      <Tombol varian="bahaya" penuh onClick={() => setYakin(true)}>
        {labelTombol}
      </Tombol>
    );
  }
  return (
    <div className="flex flex-col gap-3 rounded-kartu border border-merah/40 bg-merah-muda p-4" role="alert">
      <p className="font-semibold text-merah">{pertanyaan}</p>
      <div className="flex gap-2">
        <Tombol varian="bahaya" onClick={onHapus} disabled={sibuk} className="flex-1">
          {sibuk ? "Menghapus..." : labelYakin}
        </Tombol>
        <Tombol varian="kedua" onClick={() => setYakin(false)} disabled={sibuk} className="flex-1">
          Batal
        </Tombol>
      </div>
    </div>
  );
}

/** Pesan galat simpan (koneksi, browser menolak), di bawah form. */
export function GalatSimpan({ pesan }: { pesan: string | null }) {
  if (!pesan) return null;
  return (
    <p role="alert" className="text-sm font-medium text-merah">
      {pesan}
    </p>
  );
}
