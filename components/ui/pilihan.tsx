import { gabung } from "./gabung";

/** Pilih satu dari beberapa tampilan yang setara, mis. periode atau jenis simulasi. */
export function Pilihan<T extends string>({
  legenda,
  nama,
  opsi,
  nilai,
  ubah,
}: {
  /** Dibaca pembaca layar, tidak tampil. */
  legenda: string;
  nama: string;
  opsi: readonly { id: T; label: string }[];
  nilai: T;
  ubah: (id: T) => void;
}) {
  return (
    <fieldset className="grid auto-cols-fr grid-flow-col gap-1 rounded-kontrol border border-garis bg-permukaan p-1 md:w-80">
      <legend className="sr-only">{legenda}</legend>
      {opsi.map((o) => (
        <label
          key={o.id}
          className={gabung(
            "flex min-h-11 cursor-pointer items-center justify-center rounded-[0.5rem] text-base font-semibold transition-colors duration-200",
            "text-tinta-redup hover:text-tinta has-checked:bg-nila-muda has-checked:text-nila",
            "has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-nila",
          )}
        >
          <input
            type="radio"
            name={nama}
            value={o.id}
            checked={nilai === o.id}
            onChange={() => ubah(o.id)}
            className="sr-only"
          />
          {o.label}
        </label>
      ))}
    </fieldset>
  );
}
