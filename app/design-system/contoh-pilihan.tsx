"use client";

import { useState } from "react";
import { Dropdown, Kartu, Memuat, Pilihan } from "@/components/ui";

const PERIODE = [
  { id: "7hari", label: "7 hari" },
  { id: "4minggu", label: "4 minggu" },
] as const;

const RENTANG = [
  { id: "hari", label: "Per hari" },
  { id: "minggu", label: "Per minggu" },
  { id: "bulan", label: "Per bulan" },
] as const;

export function ContohPilihan() {
  const [periode, setPeriode] = useState<(typeof PERIODE)[number]["id"]>("7hari");
  const [rentang, setRentang] = useState<(typeof RENTANG)[number]["id"]>("minggu");
  return (
    <Kartu judul="Pilihan dan pemuatan" keterangan="Pindah tampilan setara, dan kerangka saat datanya belum datang.">
      <div className="flex flex-col gap-5">
        <Pilihan legenda="Contoh periode" nama="contoh-periode" opsi={PERIODE} nilai={periode} ubah={setPeriode} />
        <div className="flex items-center justify-between gap-3">
          <p className="text-base text-tinta-redup">Dropdown untuk pilihan kecil di kepala kartu.</p>
          <Dropdown label="Contoh rentang" opsi={RENTANG} nilai={rentang} ubah={setRentang} />
        </div>
        <Memuat teks="Contoh pemuatan" kartu={1} />
      </div>
    </Kartu>
  );
}
