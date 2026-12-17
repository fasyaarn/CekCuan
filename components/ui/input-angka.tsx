"use client";

import { useId, useState, type InputHTMLAttributes, type ReactNode } from "react";
import { formatAngka, parseBulat, parseDesimal, rapikanDesimal } from "@/lib/format";
import { Bidang, idKeterangan, kelasKotakInput } from "./bidang";
import { gabung } from "./gabung";

/**
 * - rupiah : bilangan bulat, ditampilkan "12.500", awalan "Rp"
 * - bulat  : bilangan bulat biasa (porsi, jam, bulan), ditampilkan "1.000"
 * - persen : boleh desimal pakai koma ("12,5"), akhiran "%"
 */
export type JenisAngka = "rupiah" | "bulat" | "persen";

export interface PropsInputAngka
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "onChange" | "type" | "inputMode"> {
  label: ReactNode;
  /** null = kolom kosong. Form yang memutuskan kosong boleh atau tidak. */
  nilai: number | null;
  onUbah: (nilai: number | null) => void;
  jenis?: JenisAngka;
  /** Satuan di kanan kotak, mis. "porsi", "jam". Default: "%" untuk persen. */
  akhiran?: ReactNode;
  petunjuk?: ReactNode;
  galat?: ReactNode;
}

function keTeks(nilai: number | null): string {
  return nilai === null ? "" : formatAngka(nilai);
}

function parse(teks: string, jenis: JenisAngka): number | null {
  return jenis === "persen" ? parseDesimal(teks) : parseBulat(teks);
}

/**
 * Input angka yang ramah HP: membuka keyboard angka, menulis titik ribuan otomatis,
 * dan selalu mengembalikan number (rupiah bulat) atau null, tidak pernah string.
 */
export function InputAngka({
  label,
  nilai,
  onUbah,
  jenis = "rupiah",
  akhiran,
  petunjuk,
  galat,
  id,
  className,
  ...props
}: PropsInputAngka) {
  const idOtomatis = useId();
  const idInput = id ?? idOtomatis;
  const [teks, setTeks] = useState(() => keTeks(nilai));
  const [nilaiTerakhir, setNilaiTerakhir] = useState(nilai);

  // Nilai diubah dari luar (mis. tombol "pakai contoh"): sesuaikan teks.
  if (nilai !== nilaiTerakhir) {
    setNilaiTerakhir(nilai);
    if (parse(teks, jenis) !== nilai) setTeks(keTeks(nilai));
  }

  function ketik(mentah: string) {
    if (jenis === "persen") {
      const rapi = rapikanDesimal(mentah);
      const n = parseDesimal(rapi);
      setTeks(rapi);
      setNilaiTerakhir(n);
      onUbah(n);
    } else {
      const n = parseBulat(mentah);
      setTeks(keTeks(n));
      setNilaiTerakhir(n);
      onUbah(n);
    }
  }

  const kanan = akhiran ?? (jenis === "persen" ? "%" : null);

  return (
    <Bidang id={idInput} label={label} petunjuk={petunjuk} galat={galat}>
      <div className={gabung(kelasKotakInput, galat ? "border-merah focus-within:border-merah focus-within:ring-merah/20" : undefined)}>
        {jenis === "rupiah" && (
          <span className="pl-3.5 text-base font-semibold text-tinta-redup" aria-hidden="true">
            Rp
          </span>
        )}
        <input
          id={idInput}
          type="text"
          inputMode={jenis === "persen" ? "decimal" : "numeric"}
          autoComplete="off"
          value={teks}
          onChange={(e) => ketik(e.target.value)}
          aria-invalid={galat ? true : undefined}
          aria-describedby={idKeterangan(idInput, petunjuk, galat)}
          className={gabung(
            "h-full w-full min-w-0 rounded-kontrol bg-transparent px-3.5 text-base font-semibold tabular-nums outline-none placeholder:font-normal placeholder:text-tinta-redup/70",
            jenis === "rupiah" && "pl-1.5",
            className,
          )}
          {...props}
        />
        {kanan && (
          <span className="pr-3.5 text-sm font-medium whitespace-nowrap text-tinta-redup" aria-hidden="true">
            {kanan}
          </span>
        )}
      </div>
    </Bidang>
  );
}
