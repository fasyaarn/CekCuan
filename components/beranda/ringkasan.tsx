"use client";

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import { DaftarBermasalah } from "@/components/harga/daftar-bermasalah";
import { DuaKolom, IkonCentang, IkonSeru, Kartu, Memuat, Rupiah, kelasTombol } from "@/components/ui";
import {
  hargaBermasalah,
  hariIni,
  PERIODE,
  ringkasPeriode,
  type DataCatat,
  type HargaBermasalah,
  type Periode,
} from "@/lib/demo/catatan";
import { ringkasUsaha } from "@/lib/demo/ringkasan";
import { formatAngka } from "@/lib/format";
import { GrafikUntung } from "./grafik-untung";
import { PilihPeriode } from "./pilih-periode";
import { AngkaUtama, CatatanAngka, PerKanal, PerMenu, UangKeMana } from "./rekapan";

const tanpaLangganan = () => () => {};
/** Lebih dari tiga membuat pengguna bingung mulai dari mana. */
const MAKS_SARAN = 3;

/** Isi beranda setelah usahanya lengkap. Dipakai akun dan demo; `dasar` = "/app" atau "/demo". */
export function RingkasanBeranda({ data, dasar }: { data: DataCatat; dasar: "/app" | "/demo" }) {
  const [periode, setPeriode] = useState<Periode>("7hari");
  // "Hari ini" ikut tanggal HP, bukan tanggal server (UTC).
  const hari = useSyncExternalStore(tanpaLangganan, hariIni, () => null);
  const r = useMemo(() => hari && ringkasPeriode(data, hari, periode), [data, hari, periode]);
  const masalah = useMemo(() => hargaBermasalah(ringkasUsaha(data)), [data]);
  if (!r) return <Memuat teks="Menghitung untung kamu" />;

  const { sebut: lamanya, judul, batang: jumlahBatang, hari: hariPerBatang } = PERIODE[periode];
  const saran = masalah.length > 0 ? <PerluDilakukan masalah={masalah} dasar={dasar} /> : null;
  // Status harga menumpang di bidang untung, bukan kartu sendiri: kalau semua aman, tidak ada yang perlu dibaca lagi.
  const capHarga =
    masalah.length === 0 ? (
      <p className="inline-flex w-fit items-center gap-1.5 rounded-kontrol bg-kertas px-3 py-1.5 text-sm font-semibold text-hijau">
        <IkonCentang ukuran={16} strokeWidth={3} />
        Semua harga aman
      </p>
    ) : (
      <a
        href="#perlu-dinaikkan"
        className="inline-flex w-fit items-center gap-1.5 rounded-kontrol bg-kertas px-3 py-1.5 text-sm font-semibold text-merah hover:underline"
      >
        <IkonSeru ukuran={16} strokeWidth={3} />
        {formatAngka(masalah.length)} harga perlu dinaikkan
      </a>
    );
  // Tanpa satu pun catatan tidak ada yang perlu dipilih.
  const pilihPeriode = data.catatan.length > 0 ? <PilihPeriode nilai={periode} ubah={setPeriode} /> : undefined;

  if (r.hariTercatat === 0) {
    const belumAda = (
      <Kartu
        aksi={pilihPeriode}
        judul={`Belum ada catatan ${lamanya} terakhir`}
        keterangan="Tekan Catat untuk menulis berapa porsi yang terjual hari ini. Rekapan untungnya langsung muncul di sini."
      />
    );
    return saran ? <DuaKolom kiri={belumAda} kanan={saran} /> : belumAda;
  }

  const { perKanal, perMenu } = r.total;
  // Untung tambahan menumpang di bidang untung sebagai cap, bukan kartu kecil sendiri.
  const status = (
    <>
      {capHarga}
      {r.tambahan > 0 && (
        <p className="inline-flex w-fit items-baseline gap-1.5 rounded-kontrol bg-kertas px-3 py-1.5 text-sm font-semibold">
          Bisa tambah ±<Rupiah nilai={r.tambahan} />
          <span className="sr-only">
            kalau porsi {lamanya} ini dijual di harga minimal. Ini perkiraan: pembeli bisa berkurang saat harga naik.
          </span>
        </p>
      )}
    </>
  );
  const grafik = (
    <Kartu
      aksi={pilihPeriode}
      judul={judul}
      keterangan={`${formatAngka(r.hariTercatat)} dari ${formatAngka(jumlahBatang * hariPerBatang)} hari tercatat.`}
      className="flex h-full flex-col"
    >
      {/* Di desktop kartu ini setinggi kartu "Uangnya ke mana"; grafiknya menempel di bawah. */}
      <div className="mt-auto">
        <GrafikUntung batang={r.batang} dasar={dasar} />
      </div>
    </Kartu>
  );
  // Kalau hanya satu kanal atau satu menu, isinya sama dengan angka utama, jadi tidak ditampilkan.
  const kanal = perKanal.length > 1 ? <PerKanal kanal={perKanal} /> : null;
  const menu = perMenu.length > 1 ? <PerMenu menu={perMenu} /> : null;

  /*
    Tiap baris rata kiri-kanan di desktop, tanpa ruang kosong:
    1. harga yang perlu dinaikkan, selebar penuh (isinya berjajar ke samping)
    2. grafik (2/3) + uang ke mana (1/3), sama tinggi
    3. untung per kanal + per menu, sama lebar dan sama tinggi
    Di HP semuanya satu kolom dengan urutan yang sama.
  */
  return (
    <>
      <AngkaUtama
        r={r}
        lamanya={lamanya}
        status={status}
      />
      <CatatanAngka r={r} />
      {saran}
      <div className="grid gap-4 md:gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">{grafik}</div>
        <div className="[&>*]:h-full">
          <UangKeMana r={r} target={data.usaha.targetUntungPerPorsi} />
        </div>
      </div>
      {(kanal || menu) && (
        <div className="grid gap-4 md:gap-6 lg:grid-cols-2 [&>*]:h-full">
          {kanal}
          {menu}
        </div>
      )}
    </>
  );
}

function PerluDilakukan({ masalah, dasar }: { masalah: HargaBermasalah[]; dasar: string }) {
  const teks = masalah.length > MAKS_SARAN ? `Lihat ${formatAngka(masalah.length)} harga` : "Ubah harga";
  return (
    <Kartu
      id="perlu-dinaikkan"
      judul="Naikkan harga ini dulu"
      keterangan="Untung per porsinya paling jauh dari target."
      aksi={
        <Link href={`${dasar}/harga`} className={kelasTombol("kedua", "kecil") + " hidden lg:inline-flex"}>
          {teks}
        </Link>
      }
    >
      <DaftarBermasalah harga={masalah.slice(0, MAKS_SARAN)} mendatar />
      {/* Di HP tombolnya selebar penuh di bawah daftar; di desktop pindah ke kepala kartu. */}
      <Link href={`${dasar}/harga`} className={kelasTombol("kedua", "normal", true) + " mt-4 lg:hidden"}>
        {teks}
      </Link>
    </Kartu>
  );
}
