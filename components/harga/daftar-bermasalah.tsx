import { BadgeStatus, Rupiah, gabung } from "@/components/ui";
import type { HargaBermasalah } from "@/lib/demo/catatan";

/**
 * Harga yang perlu dinaikkan: menu, kanal, harga sekarang, dan harga minimalnya. Ditaruh di dalam Kartu.
 * `mendatar`: di desktop berjajar ke samping, untuk kartu selebar penuh.
 */
export function DaftarBermasalah({ harga, mendatar = false }: { harga: HargaBermasalah[]; mendatar?: boolean }) {
  return (
    <ul
      className={gabung(
        "-mx-4 divide-y-2 divide-dashed divide-garis sm:-mx-6",
        mendatar && "lg:grid lg:grid-cols-3 lg:divide-x-2 lg:divide-y-0",
      )}
    >
      {harga.map((h) => (
        <li key={`${h.menuId}|${h.kanalId}`} className="flex items-start justify-between gap-3 px-4 py-3 sm:px-6">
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
