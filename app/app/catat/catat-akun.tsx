"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { CatatJualan } from "@/components/catat/form-catat";
import { KerangkaHalaman, Memuat } from "@/components/ui";
import type { DataCatat } from "@/lib/demo/catatan";
import { simpanCatatan } from "./aksi";

const tanpaLangganan = () => () => {};

export function CatatAkun({ data }: { data: DataCatat }) {
  // Form menunggu browser: tanggal di server (UTC) bisa beda dengan tanggal di HP.
  const diBrowser = useSyncExternalStore(tanpaLangganan, () => true, () => false);
  if (!diBrowser) return <MemuatCatatan />;

  return (
    <CatatJualan
      data={data}
      kembaliKe="/app"
      onSimpan={simpanCatatan}
      pengumuman={
        data.biayaTetap.length === 0 && (
          <p className="rounded-kartu bg-langit-muda px-4 py-3 text-base">
            Biaya gas, listrik, dan tenaga belum dihitung, jadi untungnya terlihat lebih besar dari yang sebenarnya.{" "}
            <Link href="/app/biaya" className="font-semibold text-langit-tua underline underline-offset-2">
              Hitung biaya tersembunyi
            </Link>
          </p>
        )
      }
    />
  );
}

export function MemuatCatatan() {
  return (
    <KerangkaHalaman judul="Catat jualan" kembaliKe="/app" lebar>
      <Memuat teks="Memuat catatan kamu" />
    </KerangkaHalaman>
  );
}
