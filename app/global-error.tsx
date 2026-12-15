"use client"; // menggantikan layout utama, jadi html, body, dan gaya dimuat sendiri

import { useEffect } from "react";
import { KerangkaHalaman, Tombol } from "@/components/ui";
import "./globals.css";

export default function GalatUtama({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="id" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <title>CekCuan gagal dibuka</title>
        <KerangkaHalaman
          judul="CekCuan gagal dibuka"
          keterangan="Cek koneksi internet kamu, lalu coba lagi. Data yang sudah tersimpan tidak berubah."
        >
          <Tombol onClick={() => retry()}>Coba lagi</Tombol>
        </KerangkaHalaman>
      </body>
    </html>
  );
}
