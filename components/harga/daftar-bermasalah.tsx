import { BadgeStatus, Rupiah } from "@/components/ui";
import type { HargaBermasalah } from "@/lib/demo/catatan";

/** Harga yang perlu dinaikkan: menu, kanal, harga sekarang, dan harga minimalnya. Ditaruh di dalam Kartu. */
export function DaftarBermasalah({ harga }: { harga: HargaBermasalah[] }) {
  return (
    <ul className="-mx-4 divide-y divide-garis border-y border-garis sm:-mx-5">
      {harga.map((h) => (
        <li key={`${h.menuId}|${h.kanalId}`} className="flex items-start justify-between gap-3 px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <p className="font-semibold break-words">{h.menuNama}</p>
            <p className="text-sm text-tinta-redup">{h.kanalNama}</p>
            <p className="mt-1 text-base">
              <Rupiah nilai={h.harga} /> jadi <Rupiah nilai={h.hargaMinimal} />
            </p>
          </div>
          <BadgeStatus status={h.status} className="mt-0.5 shrink-0" />
        </li>
      ))}
    </ul>
  );
}
