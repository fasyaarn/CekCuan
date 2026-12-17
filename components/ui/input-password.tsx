"use client";

import { useId, useState, type InputHTMLAttributes, type ReactNode } from "react";
import { Bidang, idKeterangan, kelasKotakInput } from "./bidang";
import { gabung } from "./gabung";
import { IkonMata, IkonMataTertutup } from "./ikon";

export interface PropsInputPassword extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: ReactNode;
  petunjuk?: ReactNode;
  galat?: ReactNode;
}

/**
 * Input password dengan tombol mata untuk melihat/menyembunyikan isinya.
 * Pengganti kolom "ulangi password": user bisa mengecek ketikannya sendiri.
 */
export function InputPassword({ label, petunjuk, galat, id, className, ...props }: PropsInputPassword) {
  const idOtomatis = useId();
  const idInput = id ?? idOtomatis;
  const [terlihat, setTerlihat] = useState(false);

  return (
    <Bidang id={idInput} label={label} petunjuk={petunjuk} galat={galat}>
      <div className={gabung(kelasKotakInput, galat ? "border-merah focus-within:border-merah focus-within:ring-merah/20" : undefined)}>
        <input
          id={idInput}
          type={terlihat ? "text" : "password"}
          // Saat terlihat, keyboard HP jangan mengubah huruf pertama jadi kapital
          // atau "membetulkan" ketikan: password jadi beda tanpa disadari.
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          aria-invalid={galat ? true : undefined}
          aria-describedby={idKeterangan(idInput, petunjuk, galat)}
          className={gabung(
            "h-full w-full min-w-0 rounded-kontrol bg-transparent pl-3.5 text-base outline-none placeholder:text-tinta-redup/70",
            className,
          )}
          {...props}
        />
        <button
          type="button"
          onClick={() => setTerlihat((v) => !v)}
          aria-label={terlihat ? "Sembunyikan password" : "Lihat password"}
          aria-pressed={terlihat}
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-kontrol text-tinta-redup transition-colors hover:text-langit-tua focus-visible:outline-2 focus-visible:outline-langit-tua"
        >
          {terlihat ? <IkonMataTertutup /> : <IkonMata />}
        </button>
      </div>
    </Bidang>
  );
}
