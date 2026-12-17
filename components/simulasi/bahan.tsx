"use client";

import Link from "next/link";
import { useId, useMemo, useState, useTransition } from "react";
import { Pilihan } from "@/components/menu/bagian";
import { namaSatuan } from "@/components/menu/satuan";
import { BadgeStatus, DuaKolom, InputAngka, Kartu, Kisi, Rupiah, Tombol, kelasTombol } from "@/components/ui";
import type { DataRingkasan } from "@/lib/demo/ringkasan";
import { menuPemakai } from "@/lib/demo/ubah";
import { formatAngka } from "@/lib/format";
import { hargaNaik, simulasiBahan, type DampakKanal, type DampakMenu } from "@/lib/simulasi/bahan";
import type { Bahan } from "@/lib/types";

/** Kenaikan awal, supaya dampaknya langsung terlihat. */
const NAIK_AWAL = 20;

export function SimulatorBahan({
  data,
  dasar,
  simpanBahan,
}: {
  data: DataRingkasan;
  dasar: string;
  simpanBahan: (bahan: Bahan) => string | void | Promise<string | void>;
}) {
  // Bahan yang dipakai paling banyak menu didahulukan; yang tidak dipakai tidak berdampak apa-apa.
  const daftar = useMemo(
    () =>
      data.bahan
        .map((b) => ({ bahan: b, pemakai: menuPemakai(data, b.id).length }))
        .filter((b) => b.pemakai > 0)
        .sort((a, b) => b.pemakai - a.pemakai || a.bahan.nama.localeCompare(b.bahan.nama, "id"))
        .map((b) => b.bahan),
    [data],
  );
  const [bahanId, setBahanId] = useState(daftar[0]?.id ?? "");
  const bahan = daftar.find((b) => b.id === bahanId);
  const [harga, setHarga] = useState<number | null>(() => (bahan ? hargaNaik(bahan.hargaBeli, NAIK_AWAL) : null));
  const [pesan, setPesan] = useState<{ galat: boolean; teks: string } | null>(null);
  const [sibuk, mulai] = useTransition();
  const idGeser = useId();

  const hasil = useMemo(() => (bahan && harga ? simulasiBahan(data, { ...bahan, hargaBeli: harga }) : null), [data, bahan, harga]);

  if (data.kanal.length === 0) {
    return (
      <Kartu judul="Atur kanal jualan dulu" keterangan="Dampaknya dihitung per kanal. Isi komisi dan kemasan tempat kamu jualan.">
        <Link href={`${dasar}/kanal`} className={kelasTombol("utama", "normal", true)}>
          Atur kanal
        </Link>
      </Kartu>
    );
  }
  if (!bahan) {
    return (
      <Kartu judul="Belum ada bahan yang dipakai" keterangan="Tambahkan menu dan takaran bahannya dulu, lalu coba lagi di sini.">
        <Link href={`${dasar}/menu/baru`} className={kelasTombol("utama", "normal", true)}>
          Tambah menu
        </Link>
      </Kartu>
    );
  }

  const persen = harga === null || bahan.hargaBeli === 0 ? 0 : (harga / bahan.hargaBeli - 1) * 100;
  const berubah = harga !== null && harga > 0 && harga !== bahan.hargaBeli;

  function pilih(id: string) {
    const b = daftar.find((x) => x.id === id);
    if (!b) return;
    setBahanId(id);
    setHarga(hargaNaik(b.hargaBeli, NAIK_AWAL));
    setPesan(null);
  }

  function ubahHarga(n: number | null) {
    setHarga(n);
    setPesan(null);
  }

  function pakai() {
    if (!bahan || !berubah) return;
    mulai(async () => {
      let galat: string | void;
      try {
        galat = await simpanBahan({ ...bahan, hargaBeli: harga });
      } catch {
        galat = "Harga bahan belum tersimpan. Cek koneksi internet kamu, lalu coba lagi.";
      }
      setPesan(galat ? { galat: true, teks: galat } : { galat: false, teks: `Harga ${bahan.nama} sudah diganti.` });
    });
  }

  return (
    <DuaKolom
      sempit="kiri"
      menempel
      kiri={
        <Kartu judul="Bahan yang naik">
          <fieldset disabled={sibuk} className="flex flex-col gap-4">
            <Pilihan label="Bahan" value={bahanId} onChange={(e) => pilih(e.target.value)}>
              {daftar.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.nama}
                </option>
              ))}
            </Pilihan>

            <div>
              <div className="flex items-baseline justify-between gap-3">
                <label htmlFor={idGeser} className="text-sm font-semibold">
                  Naik berapa persen?
                </label>
                <span className="font-semibold tabular-nums">{formatAngka(Math.round(persen))}%</span>
              </div>
              <input
                id={idGeser}
                type="range"
                min={0}
                max={100}
                step={5}
                value={Math.min(100, Math.max(0, persen))}
                onChange={(e) => ubahHarga(hargaNaik(bahan.hargaBeli, Number(e.target.value)))}
                aria-valuetext={`${formatAngka(Math.round(persen))} persen`}
                className="h-11 w-full cursor-pointer accent-langit-tua"
              />
            </div>

            <InputAngka
              label="Harga baru sekali beli"
              nilai={harga}
              onUbah={ubahHarga}
              petunjuk={
                <>
                  Sekarang <Rupiah nilai={bahan.hargaBeli} /> untuk {formatAngka(bahan.isiBeli)} {namaSatuan[bahan.satuan]}.
                </>
              }
            />

            <div className="flex flex-col gap-2">
              <Tombol varian="kedua" penuh onClick={pakai} disabled={!berubah || sibuk}>
                {sibuk ? "Menyimpan..." : "Pakai harga bahan ini"}
              </Tombol>
              {pesan ? (
                <p role={pesan.galat ? "alert" : "status"} className={pesan.galat ? "text-sm font-medium text-merah" : "text-sm font-medium"}>
                  {pesan.teks}
                </p>
              ) : (
                <p className="text-sm text-tinta-redup">Ini baru simulasi. Data kamu berubah setelah tombol ini ditekan.</p>
              )}
            </div>
          </fieldset>
        </Kartu>
      }
      kanan={
        hasil ? (
          <>
            <Kartu judul={kalimatDampak(hasil.memburuk.length, berubah)} aria-live="polite">
              <p className="text-base text-tinta-redup">
                {formatAngka(hasil.menu.length)} menu memakai {bahan.nama}. Harga di bawah ini yang sekarang kamu pasang.
              </p>
            </Kartu>
            <Kisi>
              {hasil.menu.map((m) => (
                <KartuDampak key={m.id} menu={m} />
              ))}
            </Kisi>
          </>
        ) : (
          <Kartu judul="Isi harga barunya" keterangan="Geser persennya atau tulis harga baru untuk melihat dampaknya." />
        )
      }
    />
  );
}

function kalimatDampak(memburuk: number, berubah: boolean): string {
  if (!berubah) return "Harga bahan belum berubah";
  return memburuk === 0 ? "Status semua harga tetap" : `${formatAngka(memburuk)} harga jadi tidak aman lagi`;
}

function KartuDampak({ menu }: { menu: DampakMenu }) {
  return (
    <Kartu
      judul={menu.nama}
      keteranganTampil
      keterangan={
        <>
          Modal <Rupiah nilai={menu.modalSebelum} /> jadi <Rupiah nilai={menu.modalSesudah} />
        </>
      }
    >
      <ul className="-mx-4 -mb-4 divide-y-2 divide-dashed divide-garis sm:-mx-6 sm:-mb-6">
        {menu.kanal.map((k) => (
          <BarisDampak key={k.sebelum.kanal.id} dampak={k} />
        ))}
      </ul>
    </Kartu>
  );
}

function BarisDampak({ dampak: { sebelum, sesudah } }: { dampak: DampakKanal }) {
  const lama = sebelum.terpasang;
  const baru = sesudah.terpasang;
  const kurang = baru && baru.harga < sesudah.hargaMinimal;
  return (
    <li className="px-4 py-3.5 sm:px-6">
      <p className="font-semibold">{sebelum.kanal.nama}</p>
      {lama && baru ? (
        <>
          <p className="mt-1.5 flex flex-wrap items-center gap-2">
            {lama.status !== baru.status && (
              <>
                <BadgeStatus status={lama.status} />
                <span className="text-sm text-tinta-redup">jadi</span>
              </>
            )}
            <BadgeStatus status={baru.status} />
          </p>
          <p className="mt-1.5 text-sm text-tinta-redup">
            Untung per porsi <Rupiah nilai={lama.untung} /> jadi{" "}
            <Rupiah nilai={baru.untung} className={baru.untung < 0 ? "text-merah" : undefined} />
          </p>
        </>
      ) : (
        <p className="text-sm text-tinta-redup">Belum ada harga</p>
      )}
      <p className={kurang ? "mt-1 text-sm font-semibold text-langit-tua" : "mt-1 text-sm text-tinta-redup"}>
        Harga minimal baru <Rupiah nilai={sesudah.hargaMinimal} className={kurang ? "text-langit-tua" : undefined} />
      </p>
    </li>
  );
}
