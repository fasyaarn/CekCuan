"use client";

import Link from "next/link";
import { useState } from "react";
import { RingkasanBeranda } from "@/components/beranda/ringkasan";
import { Kartu, KerangkaHalaman, Memuat, Rupiah, Tombol, kelasTombol } from "@/components/ui";
import { hariIni } from "@/lib/demo/catatan";
import { DAFTAR_CONTOH, mulaiContoh, type DataDemo, type IdContoh } from "@/lib/demo/contoh";
import { simpanDemo } from "@/lib/demo/penyimpanan";
import { useDataDemo } from "@/lib/demo/use-data-demo";

export function AplikasiDemo() {
  const data = useDataDemo();

  // Sebelum localStorage terbaca: kerangka kosong, supaya tidak berkedip ke layar pilih contoh.
  if (data === undefined) {
    return (
      <KerangkaHalaman judul="Demo" kembaliKe="/" lebar>
        <Memuat teks="Membuka data demo" />
      </KerangkaHalaman>
    );
  }
  return data ? <BerandaDemo data={data} /> : <PilihContoh />;
}

// ------------------------------ Pilih contoh ------------------------------

function PilihContoh() {
  const [pilihan, setPilihan] = useState<IdContoh>("geprek");
  const [galat, setGalat] = useState<string | null>(null);

  function pakai() {
    if (!simpanDemo(mulaiContoh(pilihan, hariIni()))) {
      setGalat("Browser kamu menolak menyimpan data. Matikan mode penyamaran, lalu coba lagi.");
    }
  }

  return (
    <KerangkaHalaman
      judul="Coba CekCuan"
      keterangan="Pilih usaha yang paling mirip dengan punyamu. Angkanya bisa kamu sesuaikan nanti."
      kembaliKe="/"
      aksiBawah={
        <Tombol penuh onClick={pakai}>
          Pakai contoh ini
        </Tombol>
      }
    >
      <fieldset className="flex flex-col gap-3">
        <legend className="sr-only">Contoh usaha</legend>
        {DAFTAR_CONTOH.map((c) => (
          <label
            key={c.id}
            className="group flex min-h-16 cursor-pointer items-center gap-3.5 rounded-kartu bg-permukaan px-4 py-3.5 transition-colors hover:bg-nila-sedang/50 has-checked:bg-nila-tua has-checked:text-white"
          >
            <input
              type="radio"
              name="contoh"
              value={c.id}
              checked={pilihan === c.id}
              onChange={() => setPilihan(c.id)}
              className="size-5 shrink-0 accent-nila-tua group-has-checked:accent-white"
            />
            <span className="min-w-0">
              <span className="block font-bold">{c.label}</span>
              <span className="block text-sm text-tinta-redup group-has-checked:text-white">{c.keterangan}</span>
            </span>
          </label>
        ))}
      </fieldset>

      {galat && (
        <p role="alert" className="text-sm font-medium text-merah">
          {galat}
        </p>
      )}

      <p className="text-sm leading-relaxed text-tinta-redup">
        Tanpa daftar. Semua angka tersimpan di browser ini saja, tidak dikirim ke mana-mana.
      </p>
    </KerangkaHalaman>
  );
}

// --------------------------------- Beranda ---------------------------------

function BerandaDemo({ data }: { data: DataDemo }) {
  return (
    <KerangkaHalaman
      judul={data.usaha.nama}
      keterangan={
        <>
          Usaha contoh. Target untung <Rupiah nilai={data.usaha.targetUntungPerPorsi} /> per porsi.
        </>
      }
      kembaliKe="/"
      tab={{ dasar: "/demo", aktif: "beranda" }}
      lebar
    >
      {data.menu.length === 0 ? (
        <Kartu judul="Belum ada menu" keterangan="Tambahkan menu dan bahannya supaya harga minimal bisa dihitung.">
          <Link href="/demo/menu/baru" className={kelasTombol("utama", "normal", true)}>
            Tambah menu
          </Link>
        </Kartu>
      ) : (
        <RingkasanBeranda data={data} dasar="/demo" />
      )}
    </KerangkaHalaman>
  );
}
