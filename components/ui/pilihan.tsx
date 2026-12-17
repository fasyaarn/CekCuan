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
    <fieldset className="grid auto-cols-fr grid-flow-col gap-1 rounded-full border-2 border-garis bg-kertas p-1 md:w-96">
      <legend className="sr-only">{legenda}</legend>
      {opsi.map((o) => (
        <label
          key={o.id}
          className={gabung(
            "flex min-h-11 cursor-pointer items-center justify-center rounded-full text-base font-semibold transition-colors duration-200",
            "text-tinta-redup hover:bg-langit-muda has-checked:bg-langit has-checked:text-tinta has-checked:shadow-[0_4px_12px_-6px_rgb(23_103_168/0.45)]",
            "has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-langit-tua",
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
