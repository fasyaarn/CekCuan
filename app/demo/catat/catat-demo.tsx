"use client";

import { CatatJualan } from "@/components/catat/form-catat";
import { simpanCatatanHari } from "@/lib/demo/catatan";
import { DenganDataDemo, tulisDemo } from "../bagian";

export function CatatDemo() {
  return (
    <DenganDataDemo judul="Catat jualan" kembaliKe="/demo">
      {(data) => (
        <CatatJualan
          data={data}
          kembaliKe="/demo"
          onSimpan={(tanggal, items) => tulisDemo(simpanCatatanHari(data, tanggal, items))}
        />
      )}
    </DenganDataDemo>
  );
}
