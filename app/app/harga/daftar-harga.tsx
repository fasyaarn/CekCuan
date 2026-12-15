"use client";

import Link from "next/link";
import { useState, useTransition, type ReactNode } from "react";
import { BadgeStatus, InputAngka, Kartu, Rupiah, Tombol, kelasTombol, labelStatus } from "@/components/ui";
import type { BarisKanal, RingkasanMenu, RingkasanUsaha } from "@/lib/demo/ringkasan";
import { formatAngka } from "@/lib/format";
import { periksaHarga, type IsianHarga } from "@/lib/harga/form";
import { cekKesehatanHarga } from "@/lib/pricing";
import type { Satuan, StatusHarga } from "@/lib/types";
import { simpanHarga } from "./aksi";

const namaSatuan: Record<Satuan, string> = { gram: "g", ml: "ml", pcs: "buah" };

export function DaftarHarga({
  ringkasan,
  target,
  adaKanal,
  adaBiaya,
}: {
  ringkasan: RingkasanUsaha;
  target: number;
  adaKanal: boolean;
  adaBiaya: boolean;
}) {
  /** Hanya satu menu yang diubah harganya dalam satu waktu. */
  const [mengubah, setMengubah] = useState<string | null>(null);

  if (!adaKanal) {
    return (
      <Kartu
        judul="Atur kanal jualan dulu"
        keterangan="Harga per kanal dihitung dari potongan tiap kanal. Isi komisi dan kemasan tempat kamu jualan."
      >
        <Link href="/app/kanal" className={kelasTombol("utama", "normal", true)}>
          Atur kanal
        </Link>
      </Kartu>
    );
  }

  return (
    <>
      {!adaBiaya && (
        <p className="rounded-kartu bg-nila-muda px-4 py-3 text-base">
          Biaya gas, listrik, dan tenaga belum dihitung, jadi modalnya masih kekecilan.{" "}
          <Link href="/app/biaya" className="font-semibold text-nila underline underline-offset-2">
            Hitung biaya tersembunyi
          </Link>
        </p>
      )}

      {ringkasan.menu.length === 0 ? (
        <Kartu
          judul="Belum ada menu"
          keterangan="Tambahkan menu dan bahannya supaya harga minimal di tiap kanal bisa dihitung."
        >
          <Link href="/app/menu/baru" className={kelasTombol("utama", "normal", true)}>
            Tambah menu
          </Link>
        </Kartu>
      ) : (
        <>
          <KalimatStatus hitung={ringkasan.hitungStatus} />
          {ringkasan.menu.map((m) => (
            <KartuMenu
              key={m.id}
              menu={m}
              target={target}
              sedangDiubah={mengubah === m.id}
              bisaDiubah={mengubah === null}
              mulaiUbah={() => setMengubah(m.id)}
              selesai={() => setMengubah(null)}
            />
          ))}
        </>
      )}
    </>
  );
}

function KalimatStatus({ hitung }: { hitung: Record<StatusHarga, number> }) {
  const total = hitung.hijau + hitung.kuning + hitung.merah;
  if (total === 0) return null;
  const bermasalah = hitung.merah + hitung.kuning;
  const urutan: StatusHarga[] = ["merah", "kuning", "hijau"];

  return (
    <Kartu
      judul={
        bermasalah === 0
          ? "Semua harga sudah aman"
          : `${formatAngka(bermasalah)} dari ${formatAngka(total)} harga belum mencapai target`
      }
      keterangan="Harga yang sekarang kamu pasang, dibanding target untung."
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

function KartuMenu({
  menu,
  target,
  sedangDiubah,
  bisaDiubah,
  mulaiUbah,
  selesai,
}: {
  menu: RingkasanMenu;
  target: number;
  sedangDiubah: boolean;
  bisaDiubah: boolean;
  mulaiUbah: () => void;
  selesai: () => void;
}) {
  if (!menu.lengkap) {
    return (
      <Kartu judul={menu.nama}>
        <p className="text-base text-merah">Harga menu ini belum bisa dihitung: {menu.galat}.</p>
      </Kartu>
    );
  }

  return (
    <Kartu
      judul={menu.nama}
      keterangan={
        <>
          Modal per porsi <Rupiah nilai={menu.hpp} />
        </>
      }
      aksi={
        !sedangDiubah && (
          <Tombol varian="hantu" ukuran="kecil" className="-my-1.5 -mr-2 h-11" onClick={mulaiUbah} disabled={!bisaDiubah}>
            Ubah harga
          </Tombol>
        )
      }
    >
      {sedangDiubah ? (
        <FormHarga menu={menu} target={target} selesai={selesai} />
      ) : (
        <>
          <ul className="-mx-4 divide-y divide-garis border-y border-garis sm:-mx-5">
            {menu.kanal.map((b) => (
              <BarisHarga key={b.kanal.id} baris={b} />
            ))}
          </ul>
          {menu.kanal.every((b) => !b.terpasang) && <PakaiMinimal menu={menu} disabled={!bisaDiubah} />}
        </>
      )}

      <details className="group -mx-4 -mb-4 sm:-mx-5 sm:-mb-5">
        <summary className="flex min-h-12 cursor-pointer list-none items-center px-4 text-sm font-semibold text-nila sm:px-5 [&::-webkit-details-marker]:hidden">
          Rincian modal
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
            >
              <Rupiah nilai={b.biaya} />
            </BarisRincian>
          ))}
          <BarisRincian label="Biaya tersembunyi">
            <Rupiah nilai={menu.tersembunyi} />
          </BarisRincian>
          <div className="mt-1 border-t border-garis pt-2.5 font-semibold">
            <BarisRincian label="Modal per porsi">
              <Rupiah nilai={menu.hpp} />
            </BarisRincian>
          </div>
        </dl>
      </details>
    </Kartu>
  );
}

/** Sekali klik untuk menu yang belum punya harga sama sekali; sesudahnya tetap bisa diubah. */
function PakaiMinimal({ menu, disabled }: { menu: Extract<RingkasanMenu, { lengkap: true }>; disabled: boolean }) {
  const [pesan, setPesan] = useState<string>();
  const [sedangSimpan, mulaiSimpan] = useTransition();

  function simpan() {
    setPesan(undefined);
    mulaiSimpan(async () => {
      const h = await simpanHarga(menu.id, Object.fromEntries(menu.kanal.map((b) => [b.kanal.id, b.hargaMinimal])));
      if (!("berhasil" in h)) setPesan(h.galat);
    });
  }

  return (
    <div className="mt-4 flex flex-col gap-2">
      <Tombol varian="kedua" penuh onClick={simpan} disabled={disabled || sedangSimpan}>
        {sedangSimpan ? "Menyimpan..." : "Pakai harga minimal"}
      </Tombol>
      <p className="text-sm text-tinta-redup">Harga jualmu beda? Tekan Ubah harga.</p>
      {pesan && (
        <p role="alert" className="text-sm font-medium text-merah">
          {pesan}
        </p>
      )}
    </div>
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

function FormHarga({
  menu,
  target,
  selesai,
}: {
  menu: Extract<RingkasanMenu, { lengkap: true }>;
  target: number;
  selesai: () => void;
}) {
  const [isian, setIsian] = useState<IsianHarga>(() =>
    Object.fromEntries(menu.kanal.map((b) => [b.kanal.id, b.terpasang?.harga ?? null])),
  );
  const [galat, setGalat] = useState<Record<string, string>>({});
  const [pesan, setPesan] = useState<string>();
  const [sedangSimpan, mulaiSimpan] = useTransition();

  function ubah(kanalId: string, n: number | null) {
    setIsian((s) => ({ ...s, [kanalId]: n }));
    if (galat[kanalId]) {
      const sisa = { ...galat };
      delete sisa[kanalId];
      setGalat(sisa);
    }
  }

  function simpan() {
    const g = periksaHarga(isian);
    setPesan(undefined);
    if (Object.keys(g).length > 0) {
      setGalat(g);
      return;
    }
    mulaiSimpan(async () => {
      const h = await simpanHarga(menu.id, isian);
      if ("berhasil" in h) {
        selesai();
        return;
      }
      setPesan(h.galat);
      if (h.galatKolom) setGalat(h.galatKolom);
    });
  }

  return (
    <div className="flex flex-col gap-4">
      {menu.kanal.map((b) => (
        <div key={b.kanal.id} className="flex flex-col gap-2">
          <InputAngka
            label={b.kanal.nama}
            nilai={isian[b.kanal.id]}
            onUbah={(n) => ubah(b.kanal.id, n)}
            petunjuk={
              <>
                Harga minimal <Rupiah nilai={b.hargaMinimal} />. Kosongkan kalau tidak dijual di sini.
              </>
            }
            galat={galat[b.kanal.id]}
          />
          <PratinjauStatus harga={isian[b.kanal.id]} baris={b} hpp={menu.hpp} target={target} />
        </div>
      ))}

      <Tombol
        varian="hantu"
        penuh
        onClick={() => {
          setIsian(Object.fromEntries(menu.kanal.map((b) => [b.kanal.id, b.hargaMinimal])));
          setGalat({});
        }}
      >
        Pakai harga minimal di semua kanal
      </Tombol>

      {pesan && (
        <p role="alert" className="text-sm font-medium text-merah">
          {pesan}
        </p>
      )}

      <div className="flex gap-3">
        <Tombol varian="kedua" onClick={selesai} disabled={sedangSimpan}>
          Batal
        </Tombol>
        <Tombol penuh onClick={simpan} disabled={sedangSimpan}>
          {sedangSimpan ? "Menyimpan..." : "Simpan harga"}
        </Tombol>
      </div>
    </div>
  );
}

/** Status harga yang sedang diketik, lewat lib/pricing. */
function PratinjauStatus({
  harga,
  baris,
  hpp,
  target,
}: {
  harga: number | null;
  baris: BarisKanal;
  hpp: number;
  target: number;
}) {
  if (harga === null || harga <= 0 || !Number.isInteger(harga)) return null;
  let hasil;
  try {
    hasil = cekKesehatanHarga(harga, hpp, baris.kanal, target);
  } catch {
    return null;
  }
  return (
    <p className="flex items-center gap-2 text-sm" aria-live="polite">
      <BadgeStatus status={hasil.status} />
      <span>
        Untung <Rupiah nilai={hasil.untung} /> per porsi
      </span>
    </p>
  );
}

function BarisRincian({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <dt className="min-w-0 text-tinta-redup">{label}</dt>
      <dd className="shrink-0">{children}</dd>
    </div>
  );
}
