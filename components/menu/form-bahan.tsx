"use client";

import { useState } from "react";
import { InputAngka, InputTeks, Tombol } from "@/components/ui";
import { adaGalat, idBaru, periksaBahan, type GalatBahan, type IsianBahan } from "@/lib/demo/ubah";
import type { Bahan, Satuan } from "@/lib/types";
import { Pilihan, fokusGalatPertama } from "./bagian";
import { namaSatuan } from "./satuan";

/**
 * Isian satu bahan: nama, satuan, harga dan isi sekali beli.
 * Dipakai di halaman bahan dan di form menu (tambah bahan baru tanpa pindah layar).
 * Tidak menyimpan sendiri: bahan yang sudah lolos pemeriksaan diserahkan ke onSimpan.
 */
export function FormBahan({
  daftarBahan,
  awal,
  tombolSimpan,
  varianSimpan = "utama",
  sibuk = false,
  onSimpan,
  onBatal,
}: {
  /** Semua bahan usaha, untuk mencegah nama kembar. */
  daftarBahan: Bahan[];
  /** Kosongkan untuk bahan baru. */
  awal?: Bahan;
  tombolSimpan: string;
  /** "kedua" kalau form ini ada di dalam layar yang sudah punya tombol utama. */
  varianSimpan?: "utama" | "kedua";
  sibuk?: boolean;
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
  const data = { bahan: daftarBahan };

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
        <Tombol varian={varianSimpan} onClick={simpan} disabled={sibuk} className="flex-1">
          {sibuk ? "Menyimpan..." : tombolSimpan}
        </Tombol>
        {onBatal && (
          <Tombol varian="kedua" onClick={onBatal} disabled={sibuk} className="flex-1">
            Batal
          </Tombol>
        )}
      </div>
    </div>
  );
}
