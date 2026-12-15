"use client"; // error boundary harus komponen client

import Link from "next/link";
import { useEffect } from "react";
import { KerangkaHalaman, Tombol, kelasTombol } from "@/components/ui";

export default function HalamanGalat({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <KerangkaHalaman
      judul="Halaman ini gagal dibuka"
      keterangan="Cek koneksi internet kamu, lalu coba lagi. Data yang sudah tersimpan tidak berubah."
    >
      <div className="flex flex-col gap-3 sm:flex-row">
        <Tombol onClick={() => retry()}>Coba lagi</Tombol>
        <Link href="/" className={kelasTombol("kedua")}>
          Ke halaman depan
        </Link>
      </div>
    </KerangkaHalaman>
  );
}
