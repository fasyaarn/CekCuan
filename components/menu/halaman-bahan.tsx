"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLayoutEffect, useState, useTransition } from "react";
import { DaftarBermasalah } from "@/components/harga/daftar-bermasalah";
import { Kartu, KerangkaHalaman, kelasTombol } from "@/components/ui";
import type { HargaBermasalah } from "@/lib/demo/catatan";
import type { DataRingkasan } from "@/lib/demo/ringkasan";
import { menuPemakai } from "@/lib/demo/ubah";
import { formatAngka } from "@/lib/format";
import { simulasiBahan } from "@/lib/simulasi/bahan";
import type { Bahan } from "@/lib/types";
import { GalatSimpan, KonfirmasiHapus } from "./bagian";
import { FormBahan } from "./form-bahan";
import type { HasilUbah } from "./form-menu";

/** Fokus pindah ke peringatan, karena tombol simpan yang tadi ditekan sudah hilang. */
const fokuskan = (el: HTMLElement | null) => el?.focus();

/**
 * Layar tambah/ubah satu bahan belanja. Cara menyimpan diberikan dari luar (demo atau Supabase).
 * Kalau bahan yang disimpan membuat harga jadi tipis atau rugi, peringatannya tampil sebelum kembali ke daftar.
 */
export function HalamanBahan({
  data,
  awal,
  dasar,
  simpanBahan,
  hapusBahan,
}: {
  data: DataRingkasan;
  awal?: Bahan;
  dasar: "/app" | "/demo";
  simpanBahan: (bahan: Bahan) => HasilUbah;
  hapusBahan: (id: string) => HasilUbah;
}) {
  const [galat, setGalat] = useState<string | null>(null);
  const [peringatan, setPeringatan] = useState<HargaBermasalah[]>([]);
  const [sibuk, mulai] = useTransition();
  const router = useRouter();
  const kembaliKe = `${dasar}/menu`;
  const pemakai = awal ? menuPemakai(data, awal.id) : [];

  // State bertahan saat pindah halaman (Cache Components), jadi peringatan lama dibuang saat layar ditinggalkan.
  useLayoutEffect(() => () => setPeringatan([]), []);

  function jalankan(aksi: () => HasilUbah) {
    mulai(async () => {
      const gagal = await aksi();
      setGalat(gagal || null);
    });
  }

  function simpan(bahan: Bahan) {
    // Dihitung sebelum disimpan, selagi `data` masih memakai harga lama.
    const { memburuk } = simulasiBahan(data, bahan);
    mulai(async () => {
      const gagal = await simpanBahan(bahan);
      setGalat(gagal || null);
      if (gagal) return;
      if (memburuk.length > 0) setPeringatan(memburuk);
      else router.push(kembaliKe);
    });
  }

  if (awal && peringatan.length > 0) {
    return (
      <KerangkaHalaman judul="Harga perlu dicek" kembaliKe={kembaliKe}>
        <div role="alert" tabIndex={-1} ref={fokuskan} className="outline-none">
          <Kartu
            judul={`${formatAngka(peringatan.length)} harga jadi tidak aman lagi`}
            keterangan={`${awal.nama} sudah disimpan. Modalnya naik, jadi naikkan harga ini supaya untungmu tetap sesuai target.`}
          >
            <DaftarBermasalah harga={peringatan} />
            <div className="mt-4 flex flex-col gap-2">
              <Link href={`${dasar}/harga`} className={kelasTombol("utama", "normal", true)}>
                Ubah harga
              </Link>
              <Link href={kembaliKe} className={kelasTombol("kedua", "normal", true)}>
                Nanti saja
              </Link>
            </div>
          </Kartu>
        </div>
      </KerangkaHalaman>
    );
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
          daftarBahan={data.bahan}
          awal={awal}
          tombolSimpan="Simpan bahan"
          sibuk={sibuk}
          onSimpan={simpan}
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
