"use client";

import { useState } from "react";
import { Kartu, Memuat, Pilihan } from "@/components/ui";

const PERIODE = [
  { id: "7hari", label: "7 hari" },
  { id: "4minggu", label: "4 minggu" },
] as const;

export function ContohPilihan() {
  const [periode, setPeriode] = useState<(typeof PERIODE)[number]["id"]>("7hari");
  return (
    <Kartu judul="Pilihan dan pemuatan" keterangan="Pindah tampilan setara, dan kerangka saat datanya belum datang.">
      <div className="flex flex-col gap-5">
        <Pilihan legenda="Contoh periode" nama="contoh-periode" opsi={PERIODE} nilai={periode} ubah={setPeriode} />
        <Memuat teks="Contoh pemuatan" kartu={1} />
      </div>
    </Kartu>
  );
}
