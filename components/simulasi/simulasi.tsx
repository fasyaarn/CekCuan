"use client";

import { useMemo, useState } from "react";
import { Pilihan } from "@/components/ui";
import { ringkasUsaha, type DataRingkasan } from "@/lib/demo/ringkasan";
import type { Bahan } from "@/lib/types";
import { SimulatorBahan } from "./bahan";
import { SimulatorPromo, type MenuPromo } from "./promo";

const PILIHAN = [
  { id: "promo", label: "Promo" },
  { id: "bahan", label: "Bahan naik" },
] as const;

/** Layar Simulasi: coba dulu dampaknya sebelum mengubah apa pun. Dipakai akun dan demo. */
export function Simulasi({
  data,
  dasar,
  simpanBahan,
}: {
  data: DataRingkasan;
  dasar: "/app" | "/demo";
  /** Teks galat kalau gagal. */
  simpanBahan: (bahan: Bahan) => string | void | Promise<string | void>;
}) {
  const [pilihan, setPilihan] = useState<(typeof PILIHAN)[number]["id"]>("promo");
  // Hanya menu yang modalnya bisa dihitung yang bisa disimulasikan.
  const menu = useMemo(
    () =>
      ringkasUsaha(data).menu.flatMap((m): MenuPromo[] =>
        m.lengkap ? [{ id: m.id, nama: m.nama, hpp: m.hpp, kanal: m.kanal }] : [],
      ),
    [data],
  );

  return (
    <>
      <Pilihan legenda="Yang mau disimulasikan" nama="simulasi" opsi={PILIHAN} nilai={pilihan} ubah={setPilihan} />

      {pilihan === "promo" ? (
        <SimulatorPromo menu={menu} target={data.usaha.targetUntungPerPorsi} adaKanal={data.kanal.length > 0} dasar={dasar} />
      ) : (
        <SimulatorBahan data={data} dasar={dasar} simpanBahan={simpanBahan} />
      )}
    </>
  );
}
