import type { Metadata } from "next";
import Link from "next/link";
import {
  BadgeStatus,
  BatangHarga,
  IkonTambah,
  InputPassword,
  KerangkaHalaman,
  Kartu,
  Rupiah,
  Tombol,
  kelasTombol,
} from "@/components/ui";
import { cekKesehatanHarga } from "@/lib/pricing";
import type { Kanal } from "@/lib/types";
import { ContohForm } from "./contoh-form";
import { ContohPilihan } from "./contoh-pilihan";

export const metadata: Metadata = {
  title: "Design system",
  robots: { index: false },
};

/*
 * Katalog komponen dasar untuk tim (bukan halaman untuk pengguna).
 * Contoh angka sama dengan dokumen rencana: geprek HPP Rp12.000, dipasang Rp17.000 di semua kanal.
 */

const HPP = 12_000;
const TARGET = 3_000;
const kanal: Kanal[] = [
  { id: "offline", nama: "Offline", komisiPersen: 0, pajakPersen: 0, biayaTetapPerTransaksi: 0, kemasan: 0 },
  { id: "wa", nama: "WA", komisiPersen: 0, pajakPersen: 0, biayaTetapPerTransaksi: 0, kemasan: 1500 },
  { id: "ojol", nama: "Ojol A (20%)", komisiPersen: 20, pajakPersen: 0, biayaTetapPerTransaksi: 0, kemasan: 1500 },
  { id: "ojol-b", nama: "Ojol B (20% + Rp1.000)", komisiPersen: 20, pajakPersen: 0, biayaTetapPerTransaksi: 1000, kemasan: 1500 },
];

const warna = [
  ["meja", "bg-meja", "Latar halaman"],
  ["kertas", "bg-kertas", "Kartu, isi input, lembar nota"],
  ["tinta", "bg-tinta", "Teks utama, tinta pulpen"],
  ["tinta-redup", "bg-tinta-redup", "Teks pendukung"],
  ["garis", "bg-garis", "Tepi kartu, garis pemisah baris"],
  ["garis-tegas", "bg-garis-tegas", "Tepi input, sumbu grafik"],
  ["langit", "bg-langit", "Stabilo: tombol utama, tab aktif, angka utama"],
  ["langit-tua", "bg-langit-tua", "Tautan, teks menonjol, grafik"],
  ["langit-muda", "bg-langit-muda", "Sorotan lembut, isi ikon duotone"],
  ["hijau", "bg-hijau", "Status aman"],
  ["kuning-terang", "bg-kuning-terang", "Status tipis"],
  ["merah", "bg-merah", "Status rugi, galat"],
] as const;

export default function HalamanDesignSystem() {
  return (
    <KerangkaHalaman
      judul="Design system"
      keterangan="Token dan komponen dasar CekCuan. Impor dari @/components/ui."
      kembaliKe="/"
      aksiBawah={<Tombol penuh>Simpan harga</Tombol>}
    >
      <Kartu judul="Angka rupiah" keterangan="Elemen paling khas. Rp kecil, angkanya yang bicara.">
        <div className="flex flex-col gap-2">
          <Rupiah nilai={21_000} ukuran="besar" />
          <Rupiah nilai={20_625} ukuran="sedang" />
          <Rupiah nilai={13_600} />
          <Rupiah nilai={-900} className="text-merah" />
        </div>
      </Kartu>

      <Kartu judul="Ayam geprek, Rp17.000 di semua kanal" keterangan="Contoh kartu hasil cek kesehatan harga.">
        <ul className="-mx-4 divide-y-2 divide-dashed divide-garis sm:-mx-6">
          {kanal.map((k) => {
            const cek = cekKesehatanHarga(17_000, HPP, k, TARGET);
            return (
              <li key={k.id} className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6">
                <div className="min-w-0">
                  <p className="font-semibold">{k.nama}</p>
                  <p className="text-sm text-tinta-redup">
                    Untung <Rupiah nilai={cek.untung} /> per porsi
                  </p>
                </div>
                <BadgeStatus status={cek.status} />
              </li>
            );
          })}
        </ul>
      </Kartu>

      <Kartu
        judul="Pembagian harga"
        keterangan="Ke mana harga jual pergi. Biaya biru dan abu-abu, hanya untung yang berwarna status."
      >
        <div className="flex flex-col gap-5">
          {[21_000, 17_000, 14_000].map((harga) => {
            const cek = cekKesehatanHarga(harga, HPP, kanal[2], TARGET);
            return (
              <div key={harga}>
                <p className="mb-2 font-semibold">
                  Ojol A, dijual <Rupiah nilai={harga} />
                </p>
                <BatangHarga rincian={cek} status={cek.status} />
              </div>
            );
          })}
        </div>
      </Kartu>

      <ContohForm />

      <ContohPilihan />

      <Kartu judul="Password" keterangan="Tombol mata menggantikan kolom ulangi password.">
        <InputPassword
          label="Password"
          autoComplete="new-password"
          petunjuk="Minimal 8 karakter, ada huruf besar, huruf kecil, dan angka."
        />
      </Kartu>

      <Kartu judul="Tombol" keterangan="Satu tombol utama per layar. Teksnya kata kerja yang jelas.">
        <div className="flex flex-col gap-3">
          <Tombol penuh>Hitung harga</Tombol>
          <Tombol varian="kedua" penuh>
            <IkonTambah /> Tambah bahan
          </Tombol>
          <div className="flex flex-wrap gap-2">
            <Tombol varian="hantu" ukuran="kecil">
              Ubah
            </Tombol>
            <Tombol varian="bahaya" ukuran="kecil">
              Hapus menu
            </Tombol>
            <Tombol ukuran="kecil" disabled>
              Nonaktif
            </Tombol>
            <Link href="/" className={kelasTombol("kedua", "kecil")}>
              Link sebagai tombol
            </Link>
          </div>
        </div>
      </Kartu>

      <Kartu judul="Status harga" keterangan="Selalu warna + ikon + kata.">
        <div className="flex flex-wrap gap-2">
          <BadgeStatus status="hijau" />
          <BadgeStatus status="kuning" />
          <BadgeStatus status="merah" />
        </div>
        <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
          <dt className="font-semibold">Aman</dt>
          <dd className="text-tinta-redup">untung sama dengan atau di atas target</dd>
          <dt className="font-semibold">Tipis</dt>
          <dd className="text-tinta-redup">masih untung, tapi di bawah target</dd>
          <dt className="font-semibold">Rugi</dt>
          <dd className="text-tinta-redup">impas atau minus</dd>
        </dl>
      </Kartu>

      <Kartu judul="Warna">
        <ul className="grid grid-cols-2 gap-3">
          {warna.map(([nama, kelas, guna]) => (
            <li key={nama} className="flex items-center gap-2.5">
              <span className={`size-9 shrink-0 rounded-kontrol ${kelas}`} />
              <span className="min-w-0 text-sm leading-tight">
                <span className="block font-semibold">{nama}</span>
                <span className="text-tinta-redup">{guna}</span>
              </span>
            </li>
          ))}
        </ul>
      </Kartu>

      <Kartu judul="Huruf" keterangan="Poppins (OFL), satu keluarga untuk semua.">
        <div className="flex flex-col gap-2">
          <p className="text-2xl font-bold tracking-tight">Judul halaman 24/700</p>
          <p className="text-lg font-semibold">Judul kartu 18/600</p>
          <p className="text-base">Teks isi 16/400. Minimal 16px supaya terbaca di HP murah.</p>
          <p className="text-sm text-tinta-redup">Teks pendukung 14/400</p>
        </div>
      </Kartu>
    </KerangkaHalaman>
  );
}
