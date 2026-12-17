"use client";

import { useState } from "react";
import { BadgeStatus, InputAngka, InputTeks, Kartu, Rupiah } from "@/components/ui";
import { cekKesehatanHarga, hargaSaran } from "@/lib/pricing";
import type { Kanal } from "@/lib/types";

/** Contoh form hidup: semua hitungan lewat lib/pricing. */
export function ContohForm() {
  const [nama, setNama] = useState("Ojol A");
  const [komisi, setKomisi] = useState<number | null>(20);
  const [kemasan, setKemasan] = useState<number | null>(1500);
  const [hargaPasang, setHargaPasang] = useState<number | null>(17_000);

  const HPP = 12_000;
  const TARGET = 3_000;

  const galatKomisi =
    komisi === null ? "Isi komisi. Tulis 0 kalau tidak ada." : komisi >= 100 ? "Komisi harus di bawah 100%." : undefined;
  const galatKemasan = kemasan === null ? "Isi biaya kemasan. Tulis 0 kalau tidak pakai." : undefined;

  const valid = !galatKomisi && !galatKemasan;
  const kanal: Kanal | null = valid
    ? { id: "contoh", nama, komisiPersen: komisi!, pajakPersen: 0, biayaTetapPerTransaksi: 0, kemasan: kemasan! }
    : null;

  const saran = kanal ? hargaSaran(HPP, kanal, TARGET) : null;
  const cek = kanal && hargaPasang !== null ? cekKesehatanHarga(hargaPasang, HPP, kanal, TARGET) : null;

  return (
    <Kartu judul="Coba isi" keterangan="HPP ayam geprek Rp12.000, target untung Rp3.000 per porsi.">
      <div className="flex flex-col gap-4">
        <InputTeks label="Nama kanal" value={nama} onChange={(e) => setNama(e.target.value)} />
        <InputAngka
          label="Komisi platform"
          jenis="persen"
          nilai={komisi}
          onUbah={setKomisi}
          petunjuk="Dipotong dari harga jual. Cek di aplikasi mitra kamu."
          galat={galatKomisi}
        />
        <InputAngka
          label="Kemasan per porsi"
          nilai={kemasan}
          onUbah={setKemasan}
          petunjuk="Box, sendok, plastik."
          galat={galatKemasan}
        />
        <InputAngka label="Harga yang kamu pasang" nilai={hargaPasang} onUbah={setHargaPasang} />

        {saran !== null && (
          <div className="rounded-kontrol bg-kertas p-4">
            <p className="text-sm font-semibold text-langit-tua">Pasang minimal</p>
            <Rupiah nilai={saran} ukuran="besar" className="text-langit-tua" />
          </div>
        )}

        {cek && (
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm">
              Di harga ini kamu untung <Rupiah nilai={cek.untung} /> per porsi.
            </p>
            <BadgeStatus status={cek.status} />
          </div>
        )}
      </div>
    </Kartu>
  );
}
