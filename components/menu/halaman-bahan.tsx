"use client";

import { useState, useTransition } from "react";
import { Kartu, KerangkaHalaman } from "@/components/ui";
import { menuPemakai } from "@/lib/demo/ubah";
import type { Bahan, Menu } from "@/lib/types";
import { GalatSimpan, KonfirmasiHapus } from "./bagian";
import { FormBahan } from "./form-bahan";
import type { HasilUbah } from "./form-menu";

/** Layar tambah/ubah satu bahan belanja. Cara menyimpan diberikan dari luar (demo atau Supabase). */
export function HalamanBahan({
  daftarBahan,
  daftarMenu,
  awal,
  kembaliKe,
  simpanBahan,
  hapusBahan,
}: {
  daftarBahan: Bahan[];
  daftarMenu: Menu[];
  awal?: Bahan;
  kembaliKe: string;
  simpanBahan: (bahan: Bahan) => HasilUbah;
  hapusBahan: (id: string) => HasilUbah;
}) {
  const [galat, setGalat] = useState<string | null>(null);
  const [sibuk, mulai] = useTransition();
  const pemakai = awal ? menuPemakai({ menu: daftarMenu }, awal.id) : [];

  function jalankan(aksi: () => HasilUbah) {
    mulai(async () => {
      const gagal = await aksi();
      setGalat(gagal || null);
    });
  }

  return (
    <KerangkaHalaman
      judul={awal ? "Ubah bahan" : "Bahan baru"}
      keterangan={
        pemakai.length > 0
          ? `Dipakai di ${pemakai.map((m) => m.nama).join(", ")}. Modal menu itu ikut berubah.`
          : "Tulis harga dan isi sesuai yang kamu beli di pasar."
      }
      kembaliKe={kembaliKe}
    >
      <Kartu>
        <FormBahan
          daftarBahan={daftarBahan}
          awal={awal}
          tombolSimpan="Simpan bahan"
          sibuk={sibuk}
          onSimpan={(bahan) => jalankan(() => simpanBahan(bahan))}
        />
      </Kartu>

      <GalatSimpan pesan={galat} />

      {awal &&
        (pemakai.length > 0 ? (
          <p className="text-sm leading-relaxed text-tinta-redup">
            Bahan ini belum bisa dihapus karena masih ada di resep. Keluarkan dulu dari menu yang memakainya.
          </p>
        ) : (
          <div className="mt-2 border-t border-garis pt-5">
            <KonfirmasiHapus
              pertanyaan={`Hapus ${awal.nama} dari bahan belanja?`}
              labelTombol="Hapus bahan"
              labelYakin="Hapus bahan"
              sibuk={sibuk}
              onHapus={() => jalankan(() => hapusBahan(awal.id))}
            />
          </div>
        ))}
    </KerangkaHalaman>
  );
}
