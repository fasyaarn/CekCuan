"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { IkonBiaya, IkonKanal, IkonMenu, Kartu, KerangkaHalaman, Kisi, Rupiah, Tombol, kelasTombol } from "@/components/ui";
import type { DataDemo } from "@/lib/demo/contoh";
import { hapusDemo } from "@/lib/demo/penyimpanan";
import { rincianBiayaLain } from "@/lib/demo/ringkasan";
import { formatAngka } from "@/lib/format";
import type { BiayaTetap } from "@/lib/types";
import { DenganDataDemo } from "../bagian";

export function UsahaDemo() {
  return (
    <DenganDataDemo judul="Usaha" tab="usaha">
      {(data) => (
        <KerangkaHalaman
          judul="Usaha"
          keterangan="Yang dipakai menghitung harga: menu, biaya, dan kanal jualan."
          tab={{ dasar: "/demo", aktif: "usaha" }}
          lebar
        >
          <Kisi>
            <Kartu
              ikon={IkonMenu}
            judul="Menu dan bahan"
              keterangan={data.menu.map((m) => m.nama).join(", ") || "Belum ada menu."}
              aksi={
                <Link href="/demo/menu" className={kelasTombol("kedua", "kecil")}>
                  Ubah
                </Link>
              }
            >
              <p className="text-base text-tinta-redup">
                {formatAngka(data.menu.length)} menu, {formatAngka(data.bahan.length)} bahan belanja
              </p>
            </Kartu>

            <Kartu ikon={IkonBiaya}
            judul="Biaya tersembunyi per porsi" keterangan="Dibagi rata ke semua menu.">
              <ul className="flex flex-col divide-y-2 divide-dashed divide-garis">
                {rincianBiayaLain(data.biayaTetap).map(({ biaya, perPorsi }) => (
                  <li key={biaya.id} className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
                    <p className="min-w-0 font-semibold">
                      {namaBiaya(biaya)}
                      <span className="sr-only">, {asalBiaya(biaya)}</span>
                    </p>
                    <Rupiah nilai={perPorsi} className="shrink-0" />
                  </li>
                ))}
              </ul>
            </Kartu>

            <Kartu ikon={IkonKanal}
            judul="Potongan tiap kanal" keterangan="Angka komisi hanya contoh. Cek tarif terbaru di aplikasi mitra kamu.">
              <ul className="flex flex-col divide-y-2 divide-dashed divide-garis">
                {data.kanal.map((k) => (
                  <li key={k.id} className="py-3 first:pt-0 last:pb-0">
                    <p className="font-semibold">{k.nama}</p>
                    <p className="text-sm text-tinta-redup">{potonganKanal(k)}</p>
                  </li>
                ))}
              </ul>
            </Kartu>
          </Kisi>

          <GantiContoh />
        </KerangkaHalaman>
      )}
    </DenganDataDemo>
  );
}

function GantiContoh() {
  const [yakin, setYakin] = useState(false);

  return (
    <section className="mt-2 flex flex-col gap-3 pt-5">
      <p className="text-sm leading-relaxed text-tinta-redup">
        Data demo tersimpan di browser ini saja. Kalau riwayat browser dihapus, datanya ikut hilang.
      </p>
      {yakin ? (
        <div className="flex flex-col gap-3 rounded-kartu bg-merah-muda p-4" role="alert">
          <p className="font-semibold text-merah">Hapus data demo ini? Angka yang sudah kamu ubah ikut hilang.</p>
          <div className="flex gap-2">
            <Tombol varian="bahaya" onClick={hapusDemo} className="flex-1">
              Hapus dan pilih lagi
            </Tombol>
            <Tombol varian="kedua" onClick={() => setYakin(false)} className="flex-1">
              Batal
            </Tombol>
          </div>
        </div>
      ) : (
        <Tombol varian="kedua" penuh className="md:w-auto md:self-start" onClick={() => setYakin(true)}>
          Ganti contoh usaha
        </Tombol>
      )}
    </section>
  );
}

// ------------------------------ Teks tampilan ------------------------------

function namaBiaya(b: BiayaTetap): string {
  switch (b.jenis) {
    case "gas":
      return "Gas";
    case "listrik":
      return "Listrik";
    case "tenaga":
      return "Tenaga kamu";
    case "alat":
    case "lainnya":
      return b.nama;
  }
}

function asalBiaya(b: BiayaTetap): ReactNode {
  switch (b.jenis) {
    case "gas":
      return (
        <>
          <Rupiah nilai={b.hargaTabung} /> per tabung, cukup untuk {formatAngka(b.porsiPerTabung)} porsi
        </>
      );
    case "listrik":
    case "lainnya":
      return (
        <>
          <Rupiah nilai={b.biayaPerBulan} /> sebulan, untuk {formatAngka(b.porsiPerBulan)} porsi
        </>
      );
    case "tenaga":
      return (
        <>
          {formatAngka(b.jamPerHari)} jam sehari, dihargai <Rupiah nilai={b.upahPerJam} /> per jam, untuk{" "}
          {formatAngka(b.porsiPerHari)} porsi
        </>
      );
    case "alat":
      return (
        <>
          Dibeli <Rupiah nilai={b.hargaAlat} />, awet {formatAngka(b.umurBulan)} bulan
        </>
      );
  }
}

function potonganKanal(k: DataDemo["kanal"][number]): ReactNode {
  const bagian: ReactNode[] = [];
  if (k.komisiPersen > 0) bagian.push(`komisi ${formatAngka(k.komisiPersen)}%`);
  if (k.pajakPersen > 0) bagian.push(`pajak ${formatAngka(k.pajakPersen)}%`);
  if (k.biayaTetapPerTransaksi > 0)
    bagian.push(
      <>
        biaya <Rupiah nilai={k.biayaTetapPerTransaksi} /> per pesanan
      </>,
    );
  if (k.kemasan > 0)
    bagian.push(
      <>
        kemasan <Rupiah nilai={k.kemasan} />
      </>,
    );
  if (bagian.length === 0) return "Tanpa potongan dan kemasan";

  return (
    <>
      Potongan:{" "}
      {bagian.map((b, i) => (
        <span key={i}>
          {i > 0 && ", "}
          {b}
        </span>
      ))}
    </>
  );
}
