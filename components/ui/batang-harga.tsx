import type { ReactNode } from "react";
import { formatPendek } from "@/lib/format";
import { bagiHarga, type JenisBagian } from "@/lib/harga/bagian";
import type { RincianUntung } from "@/lib/pricing";
import type { StatusHarga } from "@/lib/types";
import { gabung } from "./gabung";
import { Rupiah } from "./rupiah";

/**
 * Biaya memakai tiga biru; hanya untung yang berwarna status, supaya mata langsung ke sana.
 */
const warnaBiaya: Record<JenisBagian, string> = {
  potongan: "bg-nila-tua",
  kemasan: "bg-nila",
  modal: "bg-nila-sedang",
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

const garisBiaya: Record<JenisBagian, string> = {
  potongan: "stroke-nila-tua",
  kemasan: "stroke-nila",
  modal: "stroke-nila-sedang",
};
const garisUntung: Record<StatusHarga, string> = {
  hijau: "stroke-hijau",
  kuning: "stroke-kuning-terang",
  merah: "stroke-merah",
};

/** Pembagian yang sama dengan BatangHarga, sebagai donat dan daftar angka. Untuk satu ringkasan besar. */
export function DonatHarga({ rincian, status }: { rincian: RincianUntung; status: StatusHarga }) {
  const { biaya, untung, kurang } = bagiHarga(rincian);
  const ruas = [
    ...biaya.map((b) => ({ id: b.jenis as string, nilai: b.tertutup, kelas: garisBiaya[b.jenis] })),
    { id: "untung", nilai: untung, kelas: garisUntung[status] },
    { id: "kurang", nilai: kurang, kelas: "stroke-merah" },
  ].filter((r) => r.nilai > 0);
  const total = rincian.hargaJual + kurang;
  // Paling kecil 2% lingkaran, supaya untung yang tipis tetap terlihat.
  const lebar = ruas.map((r) => Math.max(r.nilai / total, 0.02));
  const jumlah = lebar.reduce((a, n) => a + n, 0);
  const persen = lebar.map((n) => (n / jumlah) * 100);

  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8 xl:flex-col xl:items-stretch xl:gap-5">
      <div aria-hidden="true" className="relative mx-auto size-48 shrink-0">
        {/* Jari-jari 15,915 membuat kelilingnya 100, jadi panjang ruas = persen. */}
        <svg viewBox="0 0 40 40" className="size-full -rotate-90">
          {ruas.map((r, i) => (
            <circle
              key={r.id}
              cx="20"
              cy="20"
              r="15.915"
              fill="none"
              strokeWidth="7"
              strokeDasharray={`${persen[i] - 0.8} ${100.8 - persen[i]}`}
              strokeDashoffset={-persen.slice(0, i).reduce((a, n) => a + n, 0)}
              className={r.kelas}
            />
          ))}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-sm text-tinta-redup">{rincian.untung < 0 ? "Rugi" : "Untung"}</span>
          <span className="text-xl font-semibold tabular-nums">{formatPendek(Math.abs(rincian.untung))}</span>
        </div>
      </div>
      <ul className="flex min-w-0 flex-1 flex-col text-base">
        {biaya.map((b) => (
          <ButirDonat key={b.jenis} titik={<TitikBagian jenis={b.jenis} />} nama={namaBiaya[b.jenis]}>
            <Rupiah nilai={b.nilai} />
          </ButirDonat>
        ))}
        <ButirDonat
          titik={<span aria-hidden="true" className={gabung("inline-block size-2.5 shrink-0 rounded-[3px]", warnaUntung[status])} />}
          nama={rincian.untung < 0 ? "Belum tertutup" : "Untung"}
        >
          <Rupiah nilai={Math.abs(rincian.untung)} className={rincian.untung < 0 ? "text-merah" : undefined} />
        </ButirDonat>
      </ul>
    </div>
  );
}

function ButirDonat({ titik, nama, children }: { titik: ReactNode; nama: string; children: ReactNode }) {
  return (
    <li className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0">
      <span className="inline-flex items-center gap-2 text-tinta-redup">
        {titik}
        {nama}
      </span>
      {children}
    </li>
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
