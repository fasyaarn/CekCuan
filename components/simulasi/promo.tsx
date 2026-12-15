"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Pilihan } from "@/components/menu/bagian";
import { BadgeStatus, BatangHarga, DuaKolom, InputAngka, Kartu, Rupiah, kelasTombol } from "@/components/ui";
import type { BarisKanal } from "@/lib/demo/ringkasan";
import { formatAngka } from "@/lib/format";
import { batasDiskon, simulasiPromo } from "@/lib/pricing";
import { periksaPromo } from "@/lib/promo/form";
import type { Rupiah as TipeRupiah } from "@/lib/types";

export interface MenuPromo {
  id: string;
  nama: string;
  hpp: TipeRupiah;
  kanal: BarisKanal[];
}

/** Harga awal: yang sedang dipasang, kalau belum ada pakai harga minimal. */
function hargaAwal(baris: BarisKanal | undefined): number | null {
  if (!baris) return null;
  return baris.terpasang?.harga ?? baris.hargaMinimal;
}

/** Kanal pertama yang punya potongan, karena promo biasanya di aplikasi ojol. */
function kanalAwal(menu: MenuPromo | undefined): string {
  if (!menu) return "";
  const berpotongan = menu.kanal.find((b) => b.kanal.komisiPersen > 0);
  return (berpotongan ?? menu.kanal[0])?.kanal.id ?? "";
}

export function SimulatorPromo({
  menu,
  target,
  adaKanal,
  dasar,
}: {
  menu: MenuPromo[];
  target: TipeRupiah;
  adaKanal: boolean;
  dasar: string;
}) {
  const [menuId, setMenuId] = useState(menu[0]?.id ?? "");
  const menuDipilih = menu.find((m) => m.id === menuId);
  const [kanalId, setKanalId] = useState(() => kanalAwal(menu[0]));
  const baris = menuDipilih?.kanal.find((b) => b.kanal.id === kanalId);
  const [harga, setHarga] = useState<number | null>(() => hargaAwal(baris));
  const [diskon, setDiskon] = useState<number | null>(20);

  if (!adaKanal) {
    return (
      <Kartu
        judul="Atur kanal jualan dulu"
        keterangan="Potongan promo bergantung pada komisi kanalnya. Isi komisi dan kemasan tempat kamu jualan."
      >
        <Link href={`${dasar}/kanal`} className={kelasTombol("utama", "normal", true)}>
          Atur kanal
        </Link>
      </Kartu>
    );
  }

  if (!menuDipilih) {
    return (
      <Kartu
        judul="Belum ada menu"
        keterangan="Tambahkan menu dan bahannya dulu supaya modal per porsinya bisa dihitung."
      >
        <Link href={`${dasar}/menu/baru`} className={kelasTombol("utama", "normal", true)}>
          Tambah menu
        </Link>
      </Kartu>
    );
  }

  function pilihMenu(id: string) {
    const m = menu.find((x) => x.id === id);
    setMenuId(id);
    // Kanal yang sama dipertahankan kalau ada, harganya ikut menu baru.
    const b = m?.kanal.find((x) => x.kanal.id === kanalId) ?? m?.kanal.find((x) => x.kanal.id === kanalAwal(m));
    if (b) setKanalId(b.kanal.id);
    setHarga(hargaAwal(b));
  }

  function pilihKanal(id: string) {
    setKanalId(id);
    setHarga(hargaAwal(menuDipilih?.kanal.find((x) => x.kanal.id === id)));
  }

  const galat = periksaPromo({ harga, diskon });

  return (
    <DuaKolom
      sempit="kiri"
      menempel
      kiri={
        <Kartu judul="Promo yang mau dicek">
          <div className="flex flex-col gap-4">
            <Pilihan label="Menu" value={menuId} onChange={(e) => pilihMenu(e.target.value)}>
              {menu.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.nama}
                </option>
              ))}
            </Pilihan>

            <Pilihan label="Kanal" value={kanalId} onChange={(e) => pilihKanal(e.target.value)}>
              {menuDipilih.kanal.map((b) => (
                <option key={b.kanal.id} value={b.kanal.id}>
                  {b.kanal.nama}
                </option>
              ))}
            </Pilihan>

            <InputAngka
              label="Harga normal"
              nilai={harga}
              onUbah={setHarga}
              petunjuk={
                baris?.terpasang
                  ? "Harga yang sekarang kamu pasang di kanal ini."
                  : "Belum ada harga di kanal ini, jadi diisi harga minimal."
              }
              galat={harga === null ? undefined : galat.harga}
            />

            <InputAngka
              label="Diskon yang kamu tanggung"
              jenis="persen"
              nilai={diskon}
              onUbah={setDiskon}
              petunjuk="Bagian diskon yang dibayar dari uang kamu, bukan dari platform."
              galat={diskon === null ? undefined : galat.diskon}
            />
          </div>
        </Kartu>
      }
      kanan={
        <>
          {baris && harga !== null && diskon !== null && Object.keys(galat).length === 0 ? (
            <Hasil baris={baris} hpp={menuDipilih.hpp} harga={harga} diskon={diskon} target={target} dasar={dasar} />
          ) : (
            <Kartu keterangan="Isi harga normal dan besar diskon untuk melihat hasilnya." />
          )}

          <p className="px-1 text-sm text-tinta-redup">
            Hitungan ini menganggap komisi dipotong dari harga setelah diskon. Aturan tiap platform bisa beda, jadi cek
            lagi di aplikasi mitra kamu.
          </p>
        </>
      }
    />
  );
}

function Hasil({
  baris,
  hpp,
  harga,
  diskon,
  target,
  dasar,
}: {
  baris: BarisKanal;
  hpp: TipeRupiah;
  harga: TipeRupiah;
  diskon: number;
  target: TipeRupiah;
  dasar: string;
}) {
  let hasil, tanpaPromo, batas;
  try {
    hasil = simulasiPromo(harga, diskon, hpp, baris.kanal, target);
    tanpaPromo = simulasiPromo(harga, 0, hpp, baris.kanal, target);
    batas = batasDiskon(harga, hpp, baris.kanal, target);
  } catch (e) {
    return (
      <Kartu>
        <p className="text-base text-merah">
          Belum bisa dihitung: {e instanceof Error ? e.message : "ada angka yang belum benar"}. Cek lagi pengaturan kanal
          ini.
        </p>
      </Kartu>
    );
  }

  const rugi = hasil.untung < 0;
  const selisih = tanpaPromo.untung - hasil.untung;
  const rincianPromo = { ...hasil, hargaJual: hasil.hargaSetelahDiskon };
  const skala = Math.max(
    harga + Math.max(0, -tanpaPromo.untung),
    hasil.hargaSetelahDiskon + Math.max(0, -hasil.untung),
  );

  return (
    <>
      <Kartu
        judul={rugi ? "Promo ini bikin rugi" : hasil.status === "kuning" ? "Masih untung, tapi tipis" : "Promo ini masih aman"}
        aksi={<BadgeStatus status={hasil.status} />}
      >
        <div aria-live="polite">
          <p className="text-sm text-tinta-redup">{rugi ? "Rugi per porsi" : "Untung per porsi"}</p>
          <Rupiah nilai={Math.abs(hasil.untung)} ukuran="besar" className={rugi ? "text-merah" : undefined} />
          {selisih > 0 && (
            <p className="mt-1 text-base text-tinta-redup">
              Tanpa promo untungnya <Rupiah nilai={tanpaPromo.untung} />. Promo ini mengurangi{" "}
              <Rupiah nilai={selisih} /> per porsi.
            </p>
          )}
        </div>

        {/* Skala sama: batang promo lebih pendek sebesar diskonnya. */}
        <div className="mt-4 flex flex-col gap-4 border-t border-garis pt-4">
          <div>
            <p className="mb-2 text-sm font-semibold">Tanpa promo</p>
            <BatangHarga rincian={tanpaPromo} status={tanpaPromo.status} skala={skala} legenda={false} />
          </div>
          <div>
            <p className="mb-2 text-sm font-semibold">Dengan promo</p>
            <BatangHarga rincian={rincianPromo} status={hasil.status} skala={skala} />
          </div>
        </div>

        <dl className="mt-4 flex flex-col gap-2 border-t border-garis pt-4 text-base">
          <BarisRincian label="Harga normal">
            <Rupiah nilai={hasil.hargaJual} />
          </BarisRincian>
          <BarisRincian label={`Diskon ${formatAngka(diskon)}%`}>
            <Rupiah nilai={-hasil.diskon} />
          </BarisRincian>
          <BarisRincian label="Pembeli bayar" tebal>
            <Rupiah nilai={hasil.hargaSetelahDiskon} />
          </BarisRincian>
          {hasil.komisi > 0 && (
            <BarisRincian label={`Komisi platform ${formatAngka(baris.kanal.komisiPersen)}%`}>
              <Rupiah nilai={-hasil.komisi} />
            </BarisRincian>
          )}
          {hasil.pajak > 0 && (
            <BarisRincian label={`Pajak atau biaya layanan ${formatAngka(baris.kanal.pajakPersen)}%`}>
              <Rupiah nilai={-hasil.pajak} />
            </BarisRincian>
          )}
          {hasil.biayaTetap > 0 && (
            <BarisRincian label="Potongan per pesanan">
              <Rupiah nilai={-hasil.biayaTetap} />
            </BarisRincian>
          )}
          <BarisRincian label="Uang yang kamu terima" tebal>
            <Rupiah nilai={hasil.diterima} />
          </BarisRincian>
          <BarisRincian label="Modal per porsi">
            <Rupiah nilai={-hasil.hpp} />
          </BarisRincian>
          {hasil.kemasan > 0 && (
            <BarisRincian label="Kemasan">
              <Rupiah nilai={-hasil.kemasan} />
            </BarisRincian>
          )}
          <BarisRincian label={rugi ? "Rugi per porsi" : "Untung per porsi"} tebal>
            <Rupiah nilai={hasil.untung} className={rugi ? "text-merah" : undefined} />
          </BarisRincian>
        </dl>
      </Kartu>

      <Kartu
        judul="Batas aman diskon"
        keterangan={
          <>
            Untuk harga normal <Rupiah nilai={harga} /> di {baris.kanal.nama}.
          </>
        }
      >
        {batas.tidakRugi === null ? (
          <div className="flex flex-col gap-3">
            <p className="text-base">
              Tanpa diskon pun harga ini sudah tidak menutup biaya. Naikkan harganya dulu sebelum ikut promo.
            </p>
            <Link href={`${dasar}/harga`} className={kelasTombol("kedua", "normal", true)}>
              Cek harga per kanal
            </Link>
          </div>
        ) : (
          <dl className="flex flex-col gap-3 text-base">
            <BarisBatas label="Supaya tidak rugi" persen={batas.tidakRugi} />
            {batas.capaiTarget === null ? (
              <p className="text-base text-tinta-redup">
                Untung di harga ini sudah di bawah target <Rupiah nilai={target} />, bahkan tanpa diskon.
              </p>
            ) : (
              <BarisBatas
                label={
                  <>
                    Supaya untung tetap <Rupiah nilai={target} />
                  </>
                }
                persen={batas.capaiTarget}
              />
            )}
          </dl>
        )}
      </Kartu>
    </>
  );
}

function BarisBatas({ label, persen }: { label: ReactNode; persen: number }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <dt className="min-w-0 text-tinta-redup">{label}</dt>
      <dd className="shrink-0 font-semibold tabular-nums">
        {persen === 0 ? "Jangan diskon" : `Diskon maks. ${formatAngka(persen)}%`}
      </dd>
    </div>
  );
}

function BarisRincian({ label, tebal, children }: { label: ReactNode; tebal?: boolean; children: ReactNode }) {
  return (
    <div className={tebal ? "flex items-baseline justify-between gap-3 font-semibold" : "flex items-baseline justify-between gap-3"}>
      <dt className={tebal ? "min-w-0" : "min-w-0 text-tinta-redup"}>{label}</dt>
      <dd className="shrink-0">{children}</dd>
    </div>
  );
}
