"use client";

import Link from "next/link";
import { useId, useState, type ReactNode, type SelectHTMLAttributes } from "react";
import { InputAngka, InputTeks, Kartu, KerangkaHalaman, Tombol, kelasTombol } from "@/components/ui";
import { Bidang, idKeterangan, kelasKotakInput } from "@/components/ui/bidang";
import { gabung } from "@/components/ui/gabung";
import type { DataDemo } from "@/lib/demo/contoh";
import { adaGalat, idBaru, periksaBahan, type GalatBahan, type IsianBahan } from "@/lib/demo/ubah";
import { useDataDemo } from "@/lib/demo/use-data-demo";
import type { Bahan, Satuan } from "@/lib/types";

/** Layar demo yang butuh data: tunggu localStorage terbaca, arahkan ke /demo kalau belum pilih contoh. */
export function DenganDataDemo({
  judul,
  kembaliKe,
  children,
}: {
  judul: string;
  kembaliKe: string;
  children: (data: DataDemo) => ReactNode;
}) {
  const data = useDataDemo();
  if (data === undefined) {
    return (
      <KerangkaHalaman judul={judul} kembaliKe={kembaliKe}>
        <p className="sr-only" role="status">
          Membuka data demo
        </p>
      </KerangkaHalaman>
    );
  }
  if (data === null) {
    return (
      <KerangkaHalaman judul={judul} kembaliKe="/demo">
        <Kartu judul="Pilih usaha contoh dulu" keterangan="Menu dan bahan diambil dari usaha contoh yang kamu pilih.">
          <Link href="/demo" className={kelasTombol("utama", "normal", true)}>
            Pilih usaha contoh
          </Link>
        </Kartu>
      </KerangkaHalaman>
    );
  }
  return children(data);
}

/** Kotak "tidak ditemukan" untuk menu/bahan yang sudah dihapus atau link lama. */
export function TidakDitemukan({ judul, apa, kembaliKe }: { judul: string; apa: string; kembaliKe: string }) {
  return (
    <KerangkaHalaman judul={judul} kembaliKe={kembaliKe}>
      <Kartu judul={`${apa} ini tidak ada`} keterangan="Mungkin sudah dihapus, atau kamu ganti usaha contoh.">
        <Link href={kembaliKe} className={kelasTombol("kedua", "normal", true)}>
          Kembali ke menu dan bahan
        </Link>
      </Kartu>
    </KerangkaHalaman>
  );
}

export const namaSatuan: Record<Satuan, string> = { gram: "gram", ml: "ml", pcs: "buah" };
export const singkatanSatuan: Record<Satuan, string> = { gram: "g", ml: "ml", pcs: "buah" };

/** Select bergaya input. Native supaya ramah HP dan pembaca layar. */
export function Pilihan({
  label,
  petunjuk,
  galat,
  children,
  className,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & { label: ReactNode; petunjuk?: ReactNode; galat?: ReactNode }) {
  const id = useId();
  return (
    <Bidang id={id} label={label} petunjuk={petunjuk} galat={galat}>
      <div className={gabung(kelasKotakInput, "relative", galat ? "border-merah" : "border-garis-tegas")}>
        <select
          id={id}
          aria-invalid={galat ? true : undefined}
          aria-describedby={idKeterangan(id, petunjuk, galat)}
          className={gabung(
            "h-full w-full min-w-0 cursor-pointer appearance-none rounded-kontrol bg-transparent pr-10 pl-3.5 text-base outline-none",
            className,
          )}
          {...props}
        >
          {children}
        </select>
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
          className="pointer-events-none absolute right-3.5 text-tinta-redup"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </div>
    </Bidang>
  );
}

/**
 * Isian satu bahan: nama, satuan, harga dan isi sekali beli.
 * Dipakai di halaman bahan dan di form menu (tambah bahan baru tanpa pindah layar).
 */
export function FormBahan({
  data,
  awal,
  tombolSimpan,
  varianSimpan = "utama",
  onSimpan,
  onBatal,
}: {
  data: DataDemo;
  /** Kosongkan untuk bahan baru. */
  awal?: Bahan;
  tombolSimpan: string;
  /** "kedua" kalau form ini ada di dalam layar yang sudah punya tombol utama. */
  varianSimpan?: "utama" | "kedua";
  onSimpan: (bahan: Bahan) => void;
  onBatal?: () => void;
}) {
  const [isian, setIsian] = useState<IsianBahan>(() => ({
    nama: awal?.nama ?? "",
    satuan: awal?.satuan ?? "gram",
    hargaBeli: awal?.hargaBeli ?? null,
    isiBeli: awal?.isiBeli ?? null,
  }));
  const [galat, setGalat] = useState<GalatBahan>({});
  const [sudahKirim, setSudahKirim] = useState(false);

  function ubah(sebagian: Partial<IsianBahan>) {
    const baru = { ...isian, ...sebagian };
    setIsian(baru);
    // Setelah sekali coba simpan, galat ikut diperbarui sambil mengetik.
    if (sudahKirim) setGalat(periksaBahan(baru, data, awal?.id));
  }

  function simpan() {
    const g = periksaBahan(isian, data, awal?.id);
    setGalat(g);
    setSudahKirim(true);
    if (adaGalat(g)) return fokusGalatPertama();
    onSimpan({
      id: awal?.id ?? idBaru(),
      nama: isian.nama.trim(),
      satuan: isian.satuan,
      hargaBeli: isian.hargaBeli!,
      isiBeli: isian.isiBeli!,
    });
  }

  return (
    <div className="flex flex-col gap-4">
      <InputTeks
        label="Nama bahan"
        value={isian.nama}
        onChange={(e) => ubah({ nama: e.target.value })}
        maxLength={100}
        autoComplete="off"
        galat={galat.nama}
      />
      <Pilihan
        label="Dihitung dalam"
        value={isian.satuan}
        onChange={(e) => ubah({ satuan: e.target.value as Satuan })}
        petunjuk="Pakai satuan yang sama saat menulis takaran di resep."
      >
        <option value="gram">Gram</option>
        <option value="ml">Mililiter (ml)</option>
        <option value="pcs">Buah</option>
      </Pilihan>
      <InputAngka
        label="Harga sekali beli"
        nilai={isian.hargaBeli}
        onUbah={(n) => ubah({ hargaBeli: n })}
        galat={galat.hargaBeli}
      />
      <InputAngka
        label="Isi sekali beli"
        jenis="bulat"
        nilai={isian.isiBeli}
        onUbah={(n) => ubah({ isiBeli: n })}
        akhiran={namaSatuan[isian.satuan]}
        petunjuk="Mis. ayam 1 kg ditulis 1.000 gram."
        galat={galat.isiBeli}
      />
      <div className="flex gap-2">
        <Tombol varian={varianSimpan} onClick={simpan} className="flex-1">
          {tombolSimpan}
        </Tombol>
        {onBatal && (
          <Tombol varian="kedua" onClick={onBatal} className="flex-1">
            Batal
          </Tombol>
        )}
      </div>
    </div>
  );
}

/**
 * Setelah simpan gagal: pindah ke isian salah yang pertama.
 * Tombol simpan menempel di bawah layar, jadi pesan galatnya bisa tidak terlihat.
 */
export function fokusGalatPertama() {
  requestAnimationFrame(() => {
    const el = document.querySelector<HTMLElement>('main [aria-invalid="true"], main [data-galat]');
    if (!el) return;
    el.scrollIntoView({ block: "center", behavior: "smooth" });
    if (el.matches("input, select")) el.focus({ preventScroll: true });
  });
}

/** Konfirmasi hapus sebaris, tanpa modal. */
export function KonfirmasiHapus({
  pertanyaan,
  labelTombol,
  labelYakin,
  onHapus,
}: {
  pertanyaan: string;
  labelTombol: string;
  labelYakin: string;
  onHapus: () => void;
}) {
  const [yakin, setYakin] = useState(false);
  if (!yakin) {
    return (
      <Tombol varian="bahaya" penuh onClick={() => setYakin(true)}>
        {labelTombol}
      </Tombol>
    );
  }
  return (
    <div className="flex flex-col gap-3 rounded-kartu border border-merah/40 bg-merah-muda p-4" role="alert">
      <p className="font-semibold text-merah">{pertanyaan}</p>
      <div className="flex gap-2">
        <Tombol varian="bahaya" onClick={onHapus} className="flex-1">
          {labelYakin}
        </Tombol>
        <Tombol varian="kedua" onClick={() => setYakin(false)} className="flex-1">
          Batal
        </Tombol>
      </div>
    </div>
  );
}
