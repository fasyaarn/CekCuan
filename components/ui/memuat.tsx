import { gabung } from "./gabung";
import { Kisi } from "./halaman";

/** Satu kartu kosong yang bentuknya mirip isi yang sedang dimuat. */
function KartuMemuat({ baris }: { baris: number }) {
  return (
    <div className="rounded-kartu border-2 border-garis bg-kertas p-4 sm:p-6">
      <Garis className="h-5 w-2/5" />
      <Garis className="mt-2 h-3.5 w-3/5" />
      <div className="mt-5 flex flex-col gap-4">
        {Array.from({ length: baris }, (_, i) => (
          <div key={i} className="flex items-center justify-between gap-6">
            <Garis className="h-4 flex-1" />
            <Garis className="h-4 w-16 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}

function Garis({ className }: { className?: string }) {
  return <div className={gabung("rounded-full bg-langit-muda", className)} />;
}

/**
 * Kerangka pemuatan: tempatnya sama dengan isi nanti, jadi layar tidak melompat.
 * `teks` dibaca pembaca layar, mis. "Memuat menu kamu".
 */
export function Memuat({ teks, kartu = 2, baris = 3 }: { teks: string; kartu?: number; baris?: number }) {
  return (
    <div role="status">
      <span className="sr-only">{teks}</span>
      <Kisi className="motion-safe:animate-pulse">
        {Array.from({ length: kartu }, (_, i) => (
          <KartuMemuat key={i} baris={baris} />
        ))}
      </Kisi>
    </div>
  );
}
