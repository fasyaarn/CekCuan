"use client";

import { DaftarHarga } from "@/components/harga/daftar-harga";
import { KerangkaHalaman } from "@/components/ui";
import { ringkasUsaha } from "@/lib/demo/ringkasan";
import { pasangHarga } from "@/lib/demo/ubah";
import { DenganDataDemo, tulisDemo } from "../bagian";

export function HargaDemo() {
  return (
    <DenganDataDemo judul="Harga per kanal" tab="harga">
      {(data) => (
        <KerangkaHalaman
          judul="Harga per kanal"
          keterangan="Harga minimal tiap menu di tiap kanal, dan apakah harga yang dipasang sudah aman."
          tab={{ dasar: "/demo", aktif: "harga" }}
          lebar
        >
          <DaftarHarga
            ringkasan={ringkasUsaha(data)}
            target={data.usaha.targetUntungPerPorsi}
            adaKanal={data.kanal.length > 0}
            adaBiaya={data.biayaTetap.length > 0}
            dasar="/demo"
            simpanHarga={(menuId, isian) => {
              const galat = tulisDemo(pasangHarga(data, menuId, isian));
              return galat ? { galat } : { berhasil: true };
            }}
          />
        </KerangkaHalaman>
      )}
    </DenganDataDemo>
  );
}
