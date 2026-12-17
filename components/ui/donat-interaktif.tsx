"use client";

import { useState } from "react";
import { formatPendek } from "@/lib/format";
import { gabung } from "./gabung";
import { Rupiah } from "./rupiah";

export interface RuasDonat {
  id: string;
  nama: string;
  /** Angka yang ditampilkan untuk bagian ini. */
  nilai: number;
  /** Panjang ruas, dalam persen lingkaran. */
  persen: number;
  /** Bagian dari harga jual, untuk keterangan "x% dari harga". */
  bagian: number;
  garis: string;
  titik: string;
  merah?: boolean;
  /** Tidak punya ruas di lingkaran (mis. biaya yang tertutup 0), tapi tetap ada di daftar. */
  tanpaRuas?: boolean;
}

/**
 * Donat yang bisa disorot: arahkan kursor atau ketuk satu ruas (atau barisnya di daftar),
 * tengah donat menampilkan nama, nilai, dan persennya.
 */
export function DonatInteraktif({ ruas, pusat }: { ruas: RuasDonat[]; pusat: { label: string; nilai: number } }) {
  const [aktif, setAktif] = useState<string | null>(null);
  const terpilih = ruas.find((r) => r.id === aktif);
  const digambar = ruas.filter((r) => !r.tanpaRuas);
  const pilih = (id: string) => setAktif((a) => (a === id ? null : id));

  return (
    <div
      className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8 lg:flex-col lg:items-stretch lg:gap-5"
      onPointerLeave={(e) => e.pointerType === "mouse" && setAktif(null)}
    >
      <div className="relative mx-auto size-48 shrink-0">
        {/* Jari-jari 15,915 membuat kelilingnya 100, jadi panjang ruas = persen. */}
        <svg viewBox="0 0 40 40" className="size-full -rotate-90" aria-hidden="true">
          {digambar.map((r, i) => (
            <circle
              key={r.id}
              cx="20"
              cy="20"
              r="15.915"
              fill="none"
              strokeWidth={aktif === r.id ? 8.5 : 7}
              strokeDasharray={`${r.persen - 0.8} ${100.8 - r.persen}`}
              strokeDashoffset={-digambar.slice(0, i).reduce((a, n) => a + n.persen, 0)}
              className={gabung(
                r.garis,
                "cursor-pointer transition-[stroke-width,opacity] duration-150",
                aktif && aktif !== r.id && "opacity-35",
              )}
              onPointerEnter={(e) => e.pointerType === "mouse" && setAktif(r.id)}
              onClick={() => pilih(r.id)}
            />
          ))}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-9 text-center">
          {terpilih ? (
            <>
              <span className="text-sm font-semibold">{terpilih.nama}</span>
              <span className={gabung("text-2xl font-bold tabular-nums", terpilih.merah && "text-merah")}>
                {formatPendek(terpilih.nilai)}
              </span>
              <span className="text-sm text-tinta-redup tabular-nums">{Math.round(terpilih.bagian)}% dari harga</span>
            </>
          ) : (
            <>
              <span className="text-sm text-tinta-redup">{pusat.label}</span>
              <span className="text-2xl font-bold tabular-nums">{formatPendek(pusat.nilai)}</span>
            </>
          )}
        </div>
      </div>
      <ul className="flex min-w-0 flex-1 flex-col text-base">
        {ruas.map((r) => (
          <li key={r.id} className="border-b-2 border-dashed border-garis last:border-b-0">
            <button
              type="button"
              aria-pressed={aktif === r.id}
              onPointerEnter={(e) => e.pointerType === "mouse" && setAktif(r.id)}
              onFocus={() => setAktif(r.id)}
              onClick={() => pilih(r.id)}
              className={gabung(
                "-mx-2 flex min-h-11 w-[calc(100%+1rem)] items-center justify-between gap-3 rounded-kontrol px-2 py-1.5 text-left",
                aktif === r.id && "bg-langit-muda",
              )}
            >
              <span className="inline-flex items-center gap-2 text-tinta-redup">
                <span aria-hidden="true" className={gabung("inline-block size-2.5 shrink-0 rounded-[3px]", r.titik)} />
                {r.nama}
              </span>
              <Rupiah nilai={r.nilai} className={r.merah ? "text-merah" : undefined} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
