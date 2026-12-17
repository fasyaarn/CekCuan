"use client";

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import { DaftarBermasalah } from "@/components/harga/daftar-bermasalah";
import { DuaKolom, Kartu, Kisi, Memuat, Pilihan, Rupiah, kelasTombol } from "@/components/ui";
import {
  hargaBermasalah,
  hariIni,
  ringkasPeriode,
  type DataCatat,
  type HargaBermasalah,
  type Periode,
} from "@/lib/demo/catatan";
import { ringkasUsaha } from "@/lib/demo/ringkasan";
import { formatAngka } from "@/lib/format";
import { GrafikUntung } from "./grafik-untung";
import { AngkaUtama, PerKanal, PerMenu, UangKeMana } from "./rekapan";

const tanpaLangganan = () => () => {};
/** Lebih dari tiga membuat pengguna bingung mulai dari mana. */
const MAKS_SARAN = 3;

const PERIODE = [
  { id: "7hari", label: "7 hari" },
  { id: "4minggu", label: "4 minggu" },
] as const;

/** Isi beranda setelah usahanya lengkap. Dipakai akun dan demo; `dasar` = "/app" atau "/demo". */
export function RingkasanBeranda({ data, dasar }: { data: DataCatat; dasar: "/app" | "/demo" }) {
  const [periode, setPeriode] = useState<Periode>("7hari");
  // "Hari ini" ikut tanggal HP, bukan tanggal server (UTC).
  const hari = useSyncExternalStore(tanpaLangganan, hariIni, () => null);
  const r = useMemo(() => hari && ringkasPeriode(data, hari, periode), [data, hari, periode]);
  const masalah = useMemo(() => hargaBermasalah(ringkasUsaha(data)), [data]);
  if (!r) return <Memuat teks="Menghitung untung kamu" />;

  const lamanya = periode === "7hari" ? "7 hari" : "4 minggu";
  const tombolCatat = (
    <Link href={`${dasar}/catat`} className={kelasTombol("utama", "normal", true) + " mt-5"}>
      Catat jualan hari ini
    </Link>
  );
  const saran = <PerluDilakukan masalah={masalah} dasar={dasar} />;
  const pilihPeriode = data.catatan.length > 0 && (
    <Pilihan legenda="Periode rekapan" nama="periode" opsi={PERIODE} nilai={periode} ubah={setPeriode} />
  );

  if (r.hariTercatat === 0) {
    return (
      <>
        {pilihPeriode}
        <DuaKolom
          kiri={
            <Kartu
              judul={`Belum ada catatan ${lamanya} terakhir`}
              keterangan="Tulis berapa porsi yang terjual hari ini, rekapan untungnya langsung muncul di sini."
            >
              {tombolCatat}
            </Kartu>
          }
          kanan={saran}
        />
      </>
    );
  }

  const { perKanal, perMenu } = r.total;
  // Tanpa saran harga, kolom kanan hampir kosong di desktop: kartu ini pindah ke sana.
  const uangKeMana = <UangKeMana r={r} target={data.usaha.targetUntungPerPorsi} />;
  return (
    <>
      {pilihPeriode}
      <AngkaUtama r={r} />
      <DuaKolom
        kiri={
          <>
            <Kartu
              judul={periode === "7hari" ? "Untung tiap hari" : "Untung tiap minggu"}
              keterangan={`${formatAngka(r.hariTercatat)} dari ${periode === "7hari" ? 7 : 28} hari tercatat.`}
            >
              <GrafikUntung batang={r.batang} dasar={dasar} />
              {tombolCatat}
            </Kartu>
            {masalah.length > 0 && uangKeMana}
          </>
        }
        kanan={
          <>
            {saran}
            {masalah.length === 0 && uangKeMana}
            {r.tambahan > 0 && (
              <Kartu judul="Untung yang bisa ditambah">
                <p className="flex items-baseline gap-1.5 text-base text-tinta-redup">
                  Kira-kira <Rupiah nilai={r.tambahan} ukuran="sedang" className="text-tinta" />
                </p>
                <p className="mt-2 text-sm text-tinta-redup">
                  Kalau porsi {lamanya} ini dijual di harga minimal. Ini perkiraan: pembeli bisa berkurang saat harga
                  naik.
                </p>
              </Kartu>
            )}
          </>
        }
      />
      {/* Kalau hanya satu kanal atau satu menu, isinya sama dengan angka utama. */}
      {(perKanal.length > 1 || perMenu.length > 1) && (
        <Kisi>
          {perKanal.length > 1 && <PerKanal kanal={perKanal} />}
          {perMenu.length > 1 && <PerMenu menu={perMenu} />}
        </Kisi>
      )}
    </>
  );
}

function PerluDilakukan({ masalah, dasar }: { masalah: HargaBermasalah[]; dasar: string }) {
  if (masalah.length === 0) {
    return <Kartu judul="Semua harga sudah aman" keterangan="Setiap harga yang kamu pasang mencapai target untung." />;
  }
  return (
    <Kartu judul="Naikkan harga ini dulu" keterangan="Untung per porsinya paling jauh dari target.">
      <DaftarBermasalah harga={masalah.slice(0, MAKS_SARAN)} />
      <Link href={`${dasar}/harga`} className={kelasTombol("kedua", "normal", true) + " mt-4"}>
        {masalah.length > MAKS_SARAN ? `Lihat ${formatAngka(masalah.length)} harga` : "Ubah harga"}
      </Link>
    </Kartu>
  );
}
