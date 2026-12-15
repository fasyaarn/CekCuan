import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/logo";
import { BadgeStatus, BatangHarga, Kartu, KunciBatang, Rupiah, TitikBagian, kelasTombol } from "@/components/ui";
import {
  HARGA_RATA_GEPREK,
  HPP_GEPREK,
  KANAL_CONTOH,
  MODAL_BAHAN_GEPREK,
  TARGET_UNTUNG_GEPREK,
} from "@/lib/demo/geprek";
import type { JenisBagian } from "@/lib/harga/bagian";
import { cekKesehatanHarga, hargaMinimal, hargaSaran, hitungUntung } from "@/lib/pricing";

/** Tujuan tombol "Coba demo" (F2). Sengaja di luar /app: demo tanpa login dan tanpa database, jadi tidak lewat proxy.ts. */
const URL_DEMO = "/demo";

// Semua angka di halaman ini dihitung lewat lib/pricing dari contoh geprek.
const kanalOjol = KANAL_CONTOH[2];
const rincianOjol = hitungUntung(HARGA_RATA_GEPREK, HPP_GEPREK, kanalOjol);
const cekSemuaKanal = KANAL_CONTOH.map((k) => ({
  kanal: k,
  rincian: cekKesehatanHarga(HARGA_RATA_GEPREK, HPP_GEPREK, k, TARGET_UNTUNG_GEPREK),
}));
const hargaMinimalKanal = KANAL_CONTOH.map((k) => ({
  kanal: k,
  persis: hargaMinimal(HPP_GEPREK, k, TARGET_UNTUNG_GEPREK),
  saran: hargaSaran(HPP_GEPREK, k, TARGET_UNTUNG_GEPREK),
}));

export default function HalamanLanding() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="mx-auto flex w-full max-w-5xl xl:max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Logo />
        <div className="flex items-center gap-1">
          <Link href="/masuk" className={kelasTombol("hantu", "kecil")}>
            Masuk
          </Link>
          <Link href={URL_DEMO} className={kelasTombol("kedua", "kecil")}>
            Coba demo
          </Link>
        </div>
      </header>

      <main className="flex flex-col">
        {/* Hero: masalahnya langsung dalam angka */}
        <section className="mx-auto grid w-full max-w-5xl xl:max-w-6xl gap-8 px-4 pt-6 pb-14 sm:px-6 md:grid-cols-[1.15fr_1fr] md:items-center md:gap-12 md:pt-12 md:pb-20">
          <div>
            <h1 className="text-[2.5rem] leading-[1.05] font-extrabold tracking-tight text-balance sm:text-5xl md:text-6xl">
              Jual Rp17.000 di ojol, untungnya tinggal Rp100.
            </h1>
            <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-tinta-redup">
              Harga yang sama di semua kanal belum tentu sama untungnya. CekCuan menghitung harga
              minimal untuk tiap kanal jualan dari modal yang lengkap, sebelum harga kamu pasang.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href={URL_DEMO} className={kelasTombol("utama", "normal") + " sm:px-8"}>
                Coba demo
              </Link>
              <p className="text-sm text-tinta-redup">Tanpa daftar. Pakai menu contoh, lalu ganti dengan menumu.</p>
            </div>
          </div>

          <Kartu
            judul={<>Ayam geprek, Rp17.000 di semua kanal</>}
            keterangan="Untung per porsi, target Rp3.000"
            className="md:p-6"
          >
            <ul className="-mx-4 divide-y divide-garis sm:-mx-5 md:-mx-6">
              {cekSemuaKanal.map(({ kanal, rincian }) => (
                <li
                  key={kanal.id}
                  className="px-4 py-3.5 sm:px-5 md:px-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm text-tinta-redup">{kanal.nama}</p>
                      <Rupiah nilai={rincian.untung} ukuran="sedang" />
                    </div>
                    <BadgeStatus status={rincian.status} />
                  </div>
                  <BatangHarga rincian={rincian} status={rincian.status} legenda={false} className="mt-2.5" />
                </li>
              ))}
            </ul>
            <KunciBatang className="border-t border-garis pt-3" />
          </Kartu>
        </section>

        {/* Kenapa bisa begitu: rincian seperti nota */}
        <Bagian
          judul="Ke mana sisanya?"
          isi={
            <>
              <p>
                Komisi ojol dipotong dari harga jual, bukan dari modal. Lalu ada kemasan yang tidak
                dipakai saat orang beli langsung.
              </p>
              <p>
                Modal Rp12.000 di sini sudah termasuk gas, listrik, tenaga kamu sendiri, dan wajan yang
                lama-lama aus. Kalau yang dihitung cuma bahan, angkanya{" "}
                <Rupiah nilai={MODAL_BAHAN_GEPREK} />, dan ruginya tidak kelihatan.
              </p>
            </>
          }
        >
          <Kartu judul="Satu porsi geprek lewat ojol" className="md:p-6">
            <BatangHarga
              rincian={rincianOjol}
              status={cekSemuaKanal[2].rincian.status}
              legenda={false}
              className="mb-4"
            />
            <dl className="flex flex-col gap-2.5 text-base">
              <BarisNota label="Harga jual" nilai={rincianOjol.hargaJual} />
              <BarisNota titik="potongan" label={`Komisi ${kanalOjol.komisiPersen}%`} nilai={-rincianOjol.komisi} />
              <BarisNota label="Yang kamu terima" nilai={rincianOjol.diterima} tebal garisAtas />
              <BarisNota titik="modal" label="Modal per porsi" nilai={-rincianOjol.hpp} />
              <BarisNota titik="kemasan" label="Kemasan" nilai={-rincianOjol.kemasan} />
              <div className="mt-1 flex items-center justify-between gap-3 border-t-2 border-dashed border-garis-tegas pt-3.5">
                <dt className="font-bold">Untung</dt>
                <dd className="flex items-center gap-3">
                  <BadgeStatus status={cekSemuaKanal[2].rincian.status} />
                  <Rupiah nilai={rincianOjol.untung} ukuran="sedang" />
                </dd>
              </div>
            </dl>
          </Kartu>
        </Bagian>

        {/* Cara kerja: memang urutan, jadi pakai nomor */}
        <Bagian
          judul="Tiga langkah sebelum harga dipasang"
          isi={
            <ol className="flex flex-col gap-5">
              <Langkah nomor={1} judul="Lengkapi modal">
                Jawab pertanyaan sehari-hari: satu tabung gas untuk berapa porsi, masak berapa jam
                sehari, wajan awet berapa bulan.
              </Langkah>
              <Langkah nomor={2} judul="Isi potongan tiap kanal">
                Komisi, biaya per pesanan, dan kemasan. Kalau tarif berubah, tinggal kamu ubah.
              </Langkah>
              <Langkah nomor={3} judul="Pasang harga minimal">
                CekCuan menghitung harga terendah yang tetap memberi untung sesuai targetmu, lalu
                menandainya Aman, Tipis, atau Rugi.
              </Langkah>
            </ol>
          }
        >
          <Kartu judul="Harga minimal geprek" keterangan="Target untung Rp3.000 per porsi" className="md:p-6">
            <ul className="-mx-4 divide-y divide-garis sm:-mx-5 md:-mx-6">
              {hargaMinimalKanal.map(({ kanal, persis, saran }) => (
                <li key={kanal.id} className="flex items-end justify-between gap-3 px-4 py-3.5 sm:px-5 md:px-6">
                  <div className="min-w-0">
                    <p className="font-semibold">{kanal.nama}</p>
                    {persis !== saran && (
                      <p className="text-sm text-tinta-redup">
                        Persisnya <Rupiah nilai={persis} />, dibulatkan ke atas
                      </p>
                    )}
                  </div>
                  <Rupiah nilai={saran} ukuran="sedang" className="text-nila" />
                </li>
              ))}
            </ul>
          </Kartu>
        </Bagian>

        {/* Kepercayaan data (T4) */}
        <section className="border-y border-garis bg-permukaan">
          <div className="mx-auto grid w-full max-w-5xl xl:max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-2 md:py-16">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight">Datamu tetap di HP kamu</h2>
              <p className="mt-3 leading-relaxed text-tinta-redup">
                Mode demo tidak butuh akun. Angka modal dan harga yang kamu isi tersimpan di browser HP
                kamu sendiri, tidak dikirim ke mana-mana.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight">Bukan aplikasi kasir</h2>
              <p className="mt-3 leading-relaxed text-tinta-redup">
                Tidak ada struk, pembayaran, atau pembukuan. CekCuan hanya membantu satu keputusan:
                harga berapa yang aman dipasang di tiap kanal.
              </p>
            </div>
          </div>
        </section>

        {/* Ajakan terakhir */}
        <section className="mx-auto w-full max-w-5xl xl:max-w-6xl px-4 py-14 sm:px-6 md:py-20">
          <h2 className="max-w-xl text-3xl font-extrabold tracking-tight text-balance md:text-4xl">
            Cek harga menumu sebelum jualan besok.
          </h2>
          <p className="mt-3 max-w-xl text-lg text-tinta-redup">
            Mulai dari menu contoh geprek, kopi, atau seblak, lalu sesuaikan dengan dapurmu.
          </p>
          <Link href={URL_DEMO} className={kelasTombol("utama", "normal") + " mt-6 w-full sm:w-auto sm:px-8"}>
            Coba demo
          </Link>
        </section>
      </main>

      <footer className="border-t border-garis">
        <div className="mx-auto flex w-full max-w-5xl xl:max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-tinta-redup sm:px-6">
          <Logo />
          <p>Angka komisi di halaman ini hanya contoh. Cek tarif terbaru di aplikasi mitra kamu.</p>
        </div>
      </footer>
    </div>
  );
}

function Bagian({ judul, isi, children }: { judul: string; isi: ReactNode; children: ReactNode }) {
  return (
    <section className="mx-auto grid w-full max-w-5xl xl:max-w-6xl gap-6 px-4 py-12 sm:px-6 md:grid-cols-2 md:items-center md:gap-12 md:py-16">
      <div>
        <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">{judul}</h2>
        <div className="mt-4 flex max-w-[34rem] flex-col gap-3 text-lg leading-relaxed text-tinta-redup">
          {isi}
        </div>
      </div>
      <div>{children}</div>
    </section>
  );
}

function BarisNota({
  titik,
  label,
  nilai,
  tebal = false,
  garisAtas = false,
}: {
  /** Warna bagian ini di batang. */
  titik?: JenisBagian;
  label: string;
  nilai: number;
  tebal?: boolean;
  garisAtas?: boolean;
}) {
  return (
    <div
      className={
        "flex items-baseline justify-between gap-3" +
        (garisAtas ? " border-t border-garis pt-2.5" : "") +
        (tebal ? " font-semibold" : "")
      }
    >
      <dt className={tebal ? "" : "text-tinta-redup"}>
        {titik && (
          <span className="mr-2">
            <TitikBagian jenis={titik} />
          </span>
        )}
        {label}
      </dt>
      <dd>
        <Rupiah nilai={nilai} />
      </dd>
    </div>
  );
}

function Langkah({ nomor, judul, children }: { nomor: number; judul: string; children: ReactNode }) {
  return (
    <li className="flex gap-4">
      <span
        className="flex size-9 shrink-0 items-center justify-center rounded-full bg-nila text-base font-bold text-white tabular-nums"
        aria-hidden="true"
      >
        {nomor}
      </span>
      <div>
        <h3 className="font-bold text-tinta">{judul}</h3>
        <p className="mt-1 text-base leading-relaxed">{children}</p>
      </div>
    </li>
  );
}
