"use client";

import Link from "next/link";
import { useMemo, useState, type ReactNode } from "react";
import { BadgeStatus, Kartu, KerangkaHalaman, Rupiah, Tombol, kelasTombol } from "@/components/ui";
import { labelStatus } from "@/components/ui/badge-status";
import { formatAngka } from "@/lib/format";
import { DAFTAR_CONTOH, salinContoh, type DataDemo, type IdContoh } from "@/lib/demo/contoh";
import { hapusDemo, simpanDemo } from "@/lib/demo/penyimpanan";
import { rincianBiayaLain, ringkasUsaha, type BarisKanal, type RingkasanMenu } from "@/lib/demo/ringkasan";
import { useDataDemo } from "@/lib/demo/use-data-demo";
import type { BiayaTetap, Satuan, StatusHarga } from "@/lib/types";

export function AplikasiDemo() {
  const data = useDataDemo();

  // Sebelum localStorage terbaca: kerangka kosong, supaya tidak berkedip ke layar pilih contoh.
  if (data === undefined) {
    return (
      <KerangkaHalaman judul="Demo" kembaliKe="/">
        <p className="sr-only" role="status">
          Membuka data demo
        </p>
      </KerangkaHalaman>
    );
  }
  return data ? <RingkasanDemo data={data} /> : <PilihContoh />;
}

// ------------------------------ Pilih contoh ------------------------------

function PilihContoh() {
  const [pilihan, setPilihan] = useState<IdContoh>("geprek");
  const [galat, setGalat] = useState<string | null>(null);

  function pakai() {
    if (!simpanDemo(salinContoh(pilihan))) {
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
            className="flex min-h-16 cursor-pointer items-center gap-3.5 rounded-kartu border border-garis bg-permukaan px-4 py-3.5 transition-colors hover:border-garis-tegas has-checked:border-nila has-checked:bg-nila-muda"
          >
            <input
              type="radio"
              name="contoh"
              value={c.id}
              checked={pilihan === c.id}
              onChange={() => setPilihan(c.id)}
              className="size-5 shrink-0 accent-nila"
            />
            <span className="min-w-0">
              <span className="block font-bold">{c.label}</span>
              <span className="block text-sm text-tinta-redup">{c.keterangan}</span>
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

// -------------------------------- Ringkasan --------------------------------

function RingkasanDemo({ data }: { data: DataDemo }) {
  const ringkasan = useMemo(() => ringkasUsaha(data), [data]);
  const biayaLain = useMemo(() => rincianBiayaLain(data.biayaTetap), [data]);
  const target = data.usaha.targetUntungPerPorsi;

  return (
    <KerangkaHalaman
      judul={data.usaha.nama}
      keterangan={
        <>
          Usaha contoh. Target untung <Rupiah nilai={target} /> per porsi.
        </>
      }
      kembaliKe="/"
      aksiBawah={
        ringkasan.menu.length > 0 && (
          <Link href="/demo/catat" className={kelasTombol("utama", "normal", true)}>
            Catat jualan hari ini
          </Link>
        )
      }
    >
      <KalimatStatus hitung={ringkasan.hitungStatus} />

      {ringkasan.menu.length === 0 && (
        <Kartu judul="Belum ada menu" keterangan="Tambahkan menu dan bahannya supaya harga minimal bisa dihitung.">
          <Link href="/demo/menu/baru" className={kelasTombol("utama", "normal", true)}>
            Tambah menu
          </Link>
        </Kartu>
      )}

      {ringkasan.menu.map((m) => (
        <KartuMenu key={m.id} menu={m} />
      ))}

      {ringkasan.menu.length > 0 && (
        <Link href="/demo/menu" className={kelasTombol("kedua", "normal", true)}>
          Ubah menu dan bahan
        </Link>
      )}

      <Kartu judul="Biaya lain per porsi" keterangan="Dibagi rata ke semua menu.">
        <ul className="flex flex-col gap-3">
          {biayaLain.map(({ biaya, perPorsi }) => (
            <li key={biaya.id} className="flex items-baseline justify-between gap-4">
              <div className="min-w-0">
                <p className="font-semibold">{namaBiaya(biaya)}</p>
                <p className="text-sm text-tinta-redup">{asalBiaya(biaya)}</p>
              </div>
              <Rupiah nilai={perPorsi} className="shrink-0" />
            </li>
          ))}
        </ul>
      </Kartu>

      <Kartu judul="Potongan tiap kanal" keterangan="Angka komisi hanya contoh. Cek tarif terbaru di aplikasi mitra kamu.">
        <ul className="flex flex-col gap-3">
          {data.kanal.map((k) => (
            <li key={k.id}>
              <p className="font-semibold">{k.nama}</p>
              <p className="text-sm text-tinta-redup">{potonganKanal(k)}</p>
            </li>
          ))}
        </ul>
      </Kartu>

      <GantiContoh />
    </KerangkaHalaman>
  );
}

function KalimatStatus({ hitung }: { hitung: Record<StatusHarga, number> }) {
  const total = hitung.hijau + hitung.kuning + hitung.merah;
  if (total === 0) return null;
  const urutan: StatusHarga[] = ["merah", "kuning", "hijau"];
  const bermasalah = hitung.merah + hitung.kuning;

  return (
    <Kartu
      judul={
        bermasalah === 0
          ? "Semua harga sudah aman"
          : `${formatAngka(bermasalah)} dari ${formatAngka(total)} harga belum mencapai target`
      }
      keterangan="Harga yang sekarang dipasang, dibanding target untung."
    >
      <ul className="flex flex-wrap gap-x-5 gap-y-2">
        {urutan.map((s) => (
          <li key={s} className="flex items-center gap-2">
            <BadgeStatus status={s} />
            <span className="font-semibold tabular-nums">{formatAngka(hitung[s])}</span>
            <span className="sr-only">harga {labelStatus[s]}</span>
          </li>
        ))}
      </ul>
    </Kartu>
  );
}

function KartuMenu({ menu }: { menu: RingkasanMenu }) {
  const ubah = (
    <Link
      href={`/demo/menu/${menu.id}`}
      className={kelasTombol("hantu", "kecil") + " -my-1.5 -mr-2 h-11"}
      aria-label={`Ubah ${menu.nama}`}
    >
      Ubah
    </Link>
  );

  if (!menu.lengkap) {
    return (
      <Kartu judul={menu.nama} aksi={ubah}>
        <p className="text-base text-merah">Harga menu ini belum bisa dihitung: {menu.galat}.</p>
      </Kartu>
    );
  }

  return (
    <Kartu
      aksi={ubah}
      judul={menu.nama}
      keterangan={
        <>
          Modal per porsi <Rupiah nilai={menu.hpp} />
        </>
      }
    >
      <ul className="-mx-4 divide-y divide-garis border-y border-garis sm:-mx-5">
        {menu.kanal.map((b) => (
          <BarisHarga key={b.kanal.id} baris={b} />
        ))}
      </ul>

      <details className="group -mx-4 -mb-4 sm:-mx-5 sm:-mb-5">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 text-sm font-semibold text-nila sm:px-5 [&::-webkit-details-marker]:hidden">
          Rincian modal
          <PanahBuka />
        </summary>
        <dl className="flex flex-col gap-2 px-4 pb-4 text-base sm:px-5 sm:pb-5">
          {menu.bahan.map((b, i) => (
            <BarisRincian
              key={i}
              label={
                <>
                  {b.nama}{" "}
                  <span className="text-sm text-tinta-redup tabular-nums">
                    {formatAngka(b.takaran)} {namaSatuan[b.satuan]}
                  </span>
                </>
              }
              nilai={b.biaya}
            />
          ))}
          <BarisRincian label="Biaya lain" nilai={menu.tersembunyi} />
          <div className="mt-1 flex items-baseline justify-between gap-3 border-t border-garis pt-2.5 font-semibold">
            <dt>Modal per porsi</dt>
            <dd>
              <Rupiah nilai={menu.hpp} />
            </dd>
          </div>
        </dl>
      </details>
    </Kartu>
  );
}

function BarisHarga({ baris }: { baris: BarisKanal }) {
  const { kanal, hargaMinimal, terpasang } = baris;
  const kurang = terpasang && terpasang.harga < hargaMinimal;

  return (
    <li className="flex items-start justify-between gap-3 px-4 py-3.5 sm:px-5">
      <div className="min-w-0">
        <p className="font-semibold">{kanal.nama}</p>
        {terpasang ? (
          <p className="text-sm text-tinta-redup">
            Dijual <Rupiah nilai={terpasang.harga} />, untung <Rupiah nilai={terpasang.untung} />
          </p>
        ) : (
          <p className="text-sm text-tinta-redup">Belum ada harga</p>
        )}
        <p className={kurang ? "text-sm font-semibold text-nila" : "text-sm text-tinta-redup"}>
          {kurang ? "Naikkan ke minimal " : "Harga minimal "}
          <Rupiah nilai={hargaMinimal} className={kurang ? "text-nila" : undefined} />
        </p>
      </div>
      {terpasang && <BadgeStatus status={terpasang.status} className="mt-0.5 shrink-0" />}
    </li>
  );
}

function BarisRincian({ label, nilai }: { label: ReactNode; nilai: number }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <dt className="min-w-0 text-tinta-redup">{label}</dt>
      <dd className="shrink-0">
        <Rupiah nilai={nilai} />
      </dd>
    </div>
  );
}

function GantiContoh() {
  const [yakin, setYakin] = useState(false);

  return (
    <section className="mt-2 flex flex-col gap-3 border-t border-garis pt-5">
      <p className="text-sm leading-relaxed text-tinta-redup">
        Data demo tersimpan di browser ini saja. Kalau riwayat browser dihapus, datanya ikut hilang.
      </p>
      {yakin ? (
        <div className="flex flex-col gap-3 rounded-kartu border border-merah/40 bg-merah-muda p-4" role="alert">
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
        <Tombol varian="kedua" penuh onClick={() => setYakin(true)}>
          Ganti contoh usaha
        </Tombol>
      )}
    </section>
  );
}

function PanahBuka() {
  return (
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
      className="shrink-0 transition-transform group-open:rotate-180"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

// ------------------------------ Teks tampilan ------------------------------

const namaSatuan: Record<Satuan, string> = { gram: "g", ml: "ml", pcs: "buah" };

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
