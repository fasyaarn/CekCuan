import type { ReactNode } from "react";
import { BadgeStatus, BatangHarga, IkonBuka, Kartu, Rupiah } from "@/components/ui";
import type { BarisKanal, RingkasanMenu } from "@/lib/demo/ringkasan";
import { formatAngka } from "@/lib/format";
import type { Satuan } from "@/lib/types";

const namaSatuan: Record<Satuan, string> = { gram: "g", ml: "ml", pcs: "buah" };

/** Satu menu dengan harga dan pembagiannya di tiap kanal. Dipakai mode demo dan akun. */
export function KartuMenuHarga({
  menu,
  aksi,
  form,
  children,
}: {
  menu: RingkasanMenu;
  aksi?: ReactNode;
  /** Menggantikan daftar harga, mis. saat harganya sedang diubah. */
  form?: ReactNode;
  /** Di bawah daftar harga. */
  children?: ReactNode;
}) {
  if (!menu.lengkap) {
    return (
      <Kartu judul={menu.nama} aksi={aksi}>
        <p className="text-base text-merah">Harga menu ini belum bisa dihitung: {menu.galat}.</p>
      </Kartu>
    );
  }

  return (
    <Kartu
      judul={menu.nama}
      keteranganTampil
      keterangan={
        <>
          Modal per porsi <Rupiah nilai={menu.hpp} />
        </>
      }
      aksi={aksi}
    >
      {form || (
        <>
          <ul className="-mx-4 divide-y-2 divide-dashed divide-garis sm:-mx-6">
            {menu.kanal.map((b) => (
              <BarisHarga key={b.kanal.id} baris={b} />
            ))}
          </ul>
          {children}
        </>
      )}

      <details className="group -mx-4 -mb-4 sm:-mx-6 sm:-mb-6">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 text-sm font-semibold text-langit-tua sm:px-6 [&::-webkit-details-marker]:hidden">
          Rincian modal
          <IkonBuka ukuran={18} className="shrink-0 transition-transform group-open:rotate-180" />
        </summary>
        <dl className="flex flex-col gap-2 px-4 pb-4 text-base sm:px-6 sm:pb-6">
          {menu.bahan.map((b, i) => (
            <BarisRincian
              key={i}
              label={
                <>
                  {b.nama}{" "}
                  <span className="text-sm text-tinta-redup tabular-nums">
                    {formatAngka(b.takaran)} {namaSatuan[b.satuan]}
                  </span>
                </>
              }
              nilai={b.biaya}
            />
          ))}
          <BarisRincian label="Biaya tersembunyi" nilai={menu.tersembunyi} />
          <div className="mt-1 pt-2.5 font-semibold">
            <BarisRincian label="Modal per porsi" nilai={menu.hpp} />
          </div>
        </dl>
      </details>
    </Kartu>
  );
}

function BarisHarga({ baris }: { baris: BarisKanal }) {
  const { kanal, hargaMinimal, terpasang } = baris;
  const kurang = terpasang && terpasang.harga < hargaMinimal;

  return (
    <li className="px-4 py-4 sm:px-6">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-semibold">{kanal.nama}</p>
          <p className="text-sm text-tinta-redup">
            {terpasang ? (
              <>
                Dijual <Rupiah nilai={terpasang.harga} />, {terpasang.untung < 0 ? "rugi" : "untung"}{" "}
                <Rupiah nilai={Math.abs(terpasang.untung)} />
              </>
            ) : (
              "Belum ada harga"
            )}
          </p>
        </div>
        {terpasang && <BadgeStatus status={terpasang.status} className="mt-0.5 shrink-0" />}
      </div>

      {terpasang && <BatangHarga rincian={terpasang.rincian} status={terpasang.status} className="mt-3" />}

      <p className={kurang ? "mt-2 text-sm font-semibold text-langit-tua" : "mt-2 text-sm text-tinta-redup"}>
        {kurang ? "Naikkan ke minimal " : "Harga minimal "}
        <Rupiah nilai={hargaMinimal} className={kurang ? "text-langit-tua" : undefined} />
      </p>
    </li>
  );
}

function BarisRincian({ label, nilai }: { label: ReactNode; nilai: number }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <dt className="min-w-0 text-tinta-redup">{label}</dt>
      <dd className="shrink-0">
        <Rupiah nilai={nilai} />
      </dd>
    </div>
  );
}
