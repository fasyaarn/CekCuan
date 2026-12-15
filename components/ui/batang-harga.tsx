import type { ReactNode } from "react";
import { bagiHarga, type JenisBagian } from "@/lib/harga/bagian";
import type { RincianUntung } from "@/lib/pricing";
import type { StatusHarga } from "@/lib/types";
import { gabung } from "./gabung";
import { Rupiah } from "./rupiah";

/**
 * Biaya sengaja netral; hanya untung yang berwarna status, supaya mata langsung ke sana.
 * Kuning memakai kuning-terang karena kuning biasa terlalu gelap untuk bidang.
 */
const warnaBiaya: Record<JenisBagian, string> = {
  potongan: "bg-tinta",
  kemasan: "bg-tinta-redup",
  modal: "bg-garis-tegas",
};
const namaBiaya: Record<JenisBagian, string> = { potongan: "Potongan", kemasan: "Kemasan", modal: "Modal" };
const warnaUntung: Record<StatusHarga, string> = { hijau: "bg-hijau", kuning: "bg-kuning-terang", merah: "bg-merah" };

const ARSIRAN =
  "bg-[repeating-linear-gradient(135deg,var(--color-merah)_0_3px,var(--color-merah-muda)_3px_6px)]";

/** Kotak warna kecil, sama dengan warna bagiannya di batang. */
export function TitikBagian({ jenis }: { jenis: JenisBagian }) {
  return <span aria-hidden="true" className={gabung("inline-block size-2.5 shrink-0 rounded-[3px]", warnaBiaya[jenis])} />;
}

/** Arti warna tanpa angka, sekali untuk beberapa batang dalam satu kartu. */
export function KunciBatang({ className }: { className?: string }) {
  return (
    <ul aria-hidden="true" className={gabung("flex flex-wrap gap-x-4 gap-y-1 text-sm text-tinta-redup", className)}>
      {(Object.keys(namaBiaya) as JenisBagian[]).map((j) => (
        <li key={j} className="inline-flex items-center gap-1.5">
          <TitikBagian jenis={j} />
          {namaBiaya[j]}
        </li>
      ))}
    </ul>
  );
}

export interface PropsBatangHarga {
  rincian: RincianUntung;
  status: StatusHarga;
  /**
   * Harga yang dianggap selebar penuh, untuk membandingkan beberapa batang.
   * Kosong = batang ini selalu selebar penuh.
   */
  skala?: number;
  /** Tampilkan angka tiap bagian di bawah batang. Kalau false, angkanya tetap dibaca pembaca layar. */
  legenda?: boolean;
  className?: string;
}

/** Ke mana harga jual pergi: potongan kanal, kemasan, modal, lalu untung (atau yang belum tertutup). */
export function BatangHarga({ rincian, status, skala, legenda = true, className }: PropsBatangHarga) {
  const { biaya, untung, kurang } = bagiHarga(rincian);
  const total = rincian.hargaJual + kurang;
  if (total <= 0) return null;
  const lebar = skala ? Math.min(100, (total / skala) * 100) : 100;

  return (
    <div className={className}>
      <div aria-hidden="true" className="flex h-3 gap-0.5 overflow-hidden rounded-full" style={{ width: `${lebar}%` }}>
        {biaya.map((b) => (
          <Ruas key={b.jenis} nilai={b.tertutup} kelas={warnaBiaya[b.jenis]} />
        ))}
        <Ruas nilai={untung} kelas={warnaUntung[status]} />
        <Ruas nilai={kurang} kelas={ARSIRAN} />
      </div>

      <ul className={legenda ? "mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-tinta-redup" : "sr-only"}>
        {biaya.map((b) => (
          <Butir key={b.jenis} titik={<TitikBagian jenis={b.jenis} />}>
            {namaBiaya[b.jenis]} <Rupiah nilai={b.nilai} />
          </Butir>
        ))}
        {kurang > 0 && (
          <Butir titik={<span aria-hidden="true" className={gabung("inline-block size-2.5 shrink-0 rounded-[3px]", ARSIRAN)} />}>
            Belum tertutup <Rupiah nilai={kurang} className="text-merah" />
          </Butir>
        )}
      </ul>
    </div>
  );
}

/** Lebar minimal 4px: untung Rp100 dari Rp17.000 tetap terlihat, sebagai garis tipis. */
function Ruas({ nilai, kelas }: { nilai: number; kelas: string }) {
  if (nilai <= 0) return null;
  return (
    <span
      className={gabung("min-w-1 basis-0 transition-[flex-grow] duration-200 ease-out", kelas)}
      style={{ flexGrow: nilai }}
    />
  );
}

function Butir({ titik, children }: { titik: ReactNode; children: ReactNode }) {
  return (
    <li className="inline-flex items-center gap-1.5">
      {titik}
      <span className="whitespace-nowrap">{children}</span>
    </li>
  );
}
