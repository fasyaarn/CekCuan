"use client";

import { Simulasi } from "@/components/simulasi/simulasi";
import { KerangkaHalaman } from "@/components/ui";
import { simpanBahan } from "@/lib/demo/ubah";
import { DenganDataDemo, tulisDemo } from "../bagian";

export function SimulasiDemo() {
  return (
    <DenganDataDemo judul="Simulasi" tab="simulasi">
      {(data) => (
        <KerangkaHalaman
          judul="Simulasi"
          keterangan="Coba dulu di sini sebelum ikut promo atau saat harga bahan naik."
          tab={{ dasar: "/demo", aktif: "simulasi" }}
          lebar
        >
          <Simulasi data={data} dasar="/demo" simpanBahan={(bahan) => tulisDemo(simpanBahan(data, bahan))} />
        </KerangkaHalaman>
      )}
    </DenganDataDemo>
  );
}
