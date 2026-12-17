import Link from "next/link";
import { IkonCentang, Kartu, kelasTombol } from "@/components/ui";
import { gabung } from "@/components/ui/gabung";
import { formatAngka } from "@/lib/format";

export interface Langkah {
  judul: string;
  keterangan: string;
  selesai: boolean;
  href: string;
  tombol: string;
}

/** Urutan menyiapkan usaha untuk akun baru. Hanya langkah berikutnya yang punya tombol. */
export function LangkahAwal({ langkah }: { langkah: Langkah[] }) {
  const berikut = langkah.findIndex((l) => !l.selesai);
  const selesai = langkah.filter((l) => l.selesai).length;
  return (
    <Kartu judul="Siapkan usaha kamu" keteranganTampil keterangan={`${formatAngka(selesai)} dari ${formatAngka(langkah.length)} langkah selesai.`}>
      <ol className="flex flex-col gap-5">
        {langkah.map((l, i) => (
          <li key={l.judul} className="flex gap-3">
            <span
              aria-hidden="true"
              className={gabung(
                "inline-flex size-8 shrink-0 items-center justify-center rounded-full text-base font-bold tabular-nums",
                l.selesai ? "bg-langit text-tinta" : i === berikut ? "border-2 border-langit bg-kertas text-tinta" : "border-2 border-garis bg-kertas text-tinta-redup",
              )}
            >
              {l.selesai ? <IkonCentang ukuran={18} strokeWidth={3} /> : i + 1}
            </span>
            <div className="min-w-0 flex-1 pt-1">
              <p className={gabung("font-semibold", i > berikut && !l.selesai && "text-tinta-redup")}>
                {l.judul}
                {l.selesai && <span className="sr-only"> (selesai)</span>}
              </p>
              {i === berikut && (
                <>
                  <p className="mt-0.5 text-base text-tinta-redup">{l.keterangan}</p>
                  <Link href={l.href} className={kelasTombol("utama", "normal", true) + " mt-3 sm:w-auto"}>
                    {l.tombol}
                  </Link>
                </>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Kartu>
  );
}
