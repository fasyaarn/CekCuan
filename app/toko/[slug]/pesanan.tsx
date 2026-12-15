"use client";

import { useState } from "react";
import { Kartu, KerangkaHalaman, Kisi, Rupiah, Tombol, kelasTombol } from "@/components/ui";
import { tautanPesan, totalPesanan, type Etalase } from "@/lib/etalase/pesan";

const MAKS_PORSI = 99;

export function Pesanan({ etalase }: { etalase: Etalase }) {
  const [jumlah, setJumlah] = useState<Record<string, number>>({});
  const total = totalPesanan(etalase.menu, jumlah);

  function ubah(id: string, selisih: number) {
    setJumlah((j) => ({ ...j, [id]: Math.min(MAKS_PORSI, Math.max(0, (j[id] ?? 0) + selisih)) }));
  }

  return (
    <KerangkaHalaman
      judul={etalase.nama}
      keterangan="Pilih menu, lalu kirim pesanan lewat WhatsApp."
      lebar
      aksiBawah={
        total > 0 ? (
          <div className="flex flex-col gap-2">
            <p className="flex items-baseline justify-between text-base">
              Total <Rupiah nilai={total} ukuran="sedang" />
            </p>
            <a
              href={tautanPesan(etalase, jumlah)}
              target="_blank"
              rel="noopener noreferrer"
              className={kelasTombol("utama", "normal", true)}
            >
              Pesan lewat WhatsApp
            </a>
          </div>
        ) : undefined
      }
    >
      {etalase.menu.length === 0 && <Kartu keterangan="Belum ada menu yang bisa dipesan." />}
      <Kisi>
        {etalase.menu.map((m) => (
          <Kartu key={m.id}>
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <h2 className="font-semibold">{m.nama}</h2>
                <Rupiah nilai={m.harga} />
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <Tombol
                  varian="kedua"
                  className="size-11 px-0"
                  onClick={() => ubah(m.id, -1)}
                  disabled={!jumlah[m.id]}
                  aria-label={`Kurangi ${m.nama}`}
                >
                  −
                </Tombol>
                <span className="w-7 text-center font-semibold tabular-nums" aria-live="polite">
                  {jumlah[m.id] ?? 0}
                </span>
                <Tombol
                  varian="kedua"
                  className="size-11 px-0"
                  onClick={() => ubah(m.id, 1)}
                  aria-label={`Tambah ${m.nama}`}
                >
                  +
                </Tombol>
              </div>
            </div>
          </Kartu>
        ))}
      </Kisi>
    </KerangkaHalaman>
  );
}
