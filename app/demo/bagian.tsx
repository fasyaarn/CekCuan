"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Kartu, KerangkaHalaman, Memuat, kelasTombol, type IdTab } from "@/components/ui";
import type { DataDemo } from "@/lib/demo/contoh";
import { simpanDemo } from "@/lib/demo/penyimpanan";
import { useDataDemo } from "@/lib/demo/use-data-demo";
/** Layar demo yang butuh data: tunggu localStorage terbaca, arahkan ke /demo kalau belum pilih contoh. */
export function DenganDataDemo({
  judul,
  kembaliKe,
  tab,
  children,
}: {
  judul: string;
  /** Untuk layar isian. Layar utama memakai `tab`. */
  kembaliKe?: string;
  tab?: IdTab;
  children: (data: DataDemo) => ReactNode;
}) {
  const data = useDataDemo();
  if (data === undefined) {
    return (
      <KerangkaHalaman judul={judul} kembaliKe={kembaliKe} tab={tab && { dasar: "/demo", aktif: tab }} lebar>
        <Memuat teks="Membuka data demo" />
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

/** Tulis data demo ke browser. Teks galat kalau browser menolak (dipakai sebagai HasilUbah form menu). */
export function tulisDemo(data: DataDemo): string | void {
  if (!simpanDemo(data)) return "Browser menolak menyimpan. Matikan mode penyamaran, lalu coba lagi.";
}
