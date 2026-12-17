import { useId, type InputHTMLAttributes, type ReactNode } from "react";
import { Bidang, idKeterangan, kelasKotakInput } from "./bidang";
import { gabung } from "./gabung";

export interface PropsInputTeks extends InputHTMLAttributes<HTMLInputElement> {
  label: ReactNode;
  petunjuk?: ReactNode;
  galat?: ReactNode;
}

export function InputTeks({ label, petunjuk, galat, id, className, ...props }: PropsInputTeks) {
  const idOtomatis = useId();
  const idInput = id ?? idOtomatis;
  return (
    <Bidang id={idInput} label={label} petunjuk={petunjuk} galat={galat}>
      <div className={gabung(kelasKotakInput, galat ? "border-merah focus-within:border-merah focus-within:ring-merah/20" : undefined)}>
        <input
          id={idInput}
          aria-invalid={galat ? true : undefined}
          aria-describedby={idKeterangan(idInput, petunjuk, galat)}
          className={gabung(
            "h-full w-full rounded-kontrol bg-transparent px-3.5 text-base outline-none placeholder:text-tinta-redup/70",
            className,
          )}
          {...props}
        />
      </div>
    </Bidang>
  );
}
