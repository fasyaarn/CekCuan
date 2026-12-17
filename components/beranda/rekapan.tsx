import { useState, type ReactNode } from "react";
import { DonatHarga, IkonUntung, Kartu, Rupiah, Tombol, gabung } from "@/components/ui";
import { rataPerPorsi, type RingkasanPeriode, type UntungKanal, type UntungMenu } from "@/lib/demo/catatan";
import { formatAngka } from "@/lib/format";
import { statusHarga } from "@/lib/pricing";

/** Menu teratas yang langsung tampil; sisanya dibuka lewat tombol. */
const MENU_AWAL = 5;

/**
 * Hasil periode ini: satu bidang biru langit dengan angka untung besar, panah naik/turun dibanding periode sebelumnya,
 * dan tiga angka pendukung yang dibaca sekilas (bukan kalimat). Tombol Catat ada di tab bawah dan sidebar.
 * Kalau rugi, bidangnya berganti kertas bertepi merah supaya tidak dibaca sebagai kabar baik.
 */
export function AngkaUtama({
  r,
  lamanya,
  status,
}: {
  r: RingkasanPeriode;
  lamanya: string;
  /** Cap kecil status harga, mis. "Semua harga aman". */
  status?: ReactNode;
}) {
  const { untung, porsi, penjualan } = r.total;
  const rugi = untung < 0;
  const selisih = r.sebelumnya ? untung - r.sebelumnya.untung : null;
  return (
    <section
      aria-labelledby="judul-untung"
      className={gabung(
        "rounded-kartu p-5 sm:p-7 lg:flex lg:items-center lg:justify-between lg:gap-10",
        rugi ? "border-2 border-merah/40 bg-kertas" : "bg-langit [--color-tinta-redup:#1d3f63]",
      )}
    >
      <div className="min-w-0">
        <h2 id="judul-untung" className="flex items-center gap-2 text-base font-semibold">
          <IkonUntung ukuran={22} className={rugi ? "text-merah" : undefined} />
          {rugi ? "Rugi" : "Untung"} {lamanya} terakhir
        </h2>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">
          <Rupiah
            nilai={Math.abs(untung)}
            ukuran="besar"
            className={gabung("text-[2.75rem] sm:text-6xl", rugi && "text-merah")}
          />
          {selisih !== null && selisih !== 0 && <Selisih nilai={selisih} />}
        </div>
        {status && <div className="mt-3 flex flex-wrap gap-2">{status}</div>}
      </div>

      <dl className="mt-5 grid grid-cols-[1.35fr_1fr_1fr] divide-x-2 divide-dashed divide-tinta/20 border-t-2 border-dashed border-tinta/20 pt-4 lg:mt-0 lg:w-[30rem] lg:shrink-0 lg:border-t-0 lg:border-l-2 lg:pt-0 lg:pl-8">
        <Statistik label="Uang masuk">
          <Rupiah nilai={penjualan} />
        </Statistik>
        <Statistik label="Porsi">{formatAngka(porsi)}</Statistik>
        {r.untungPerPorsi !== null && (
          <Statistik label={r.untungPerPorsi < 0 ? "Rugi/porsi" : "Untung/porsi"}>
            <Rupiah nilai={Math.abs(r.untungPerPorsi)} className={r.untungPerPorsi < 0 ? "text-merah" : undefined} />
          </Statistik>
        )}
      </dl>
    </section>
  );
}

/** Satu angka pendukung: nama pendek di atas, angka di bawah. */
function Statistik({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="min-w-0 px-3 first:pl-0 last:pr-0 lg:px-5">
      <dt className="text-sm text-tinta-redup">{label}</dt>
      <dd className="mt-0.5 text-base font-bold tabular-nums sm:text-xl">{children}</dd>
    </div>
  );
}

/** Panah naik/turun dibanding periode sebelumnya; kalimat lengkapnya untuk pembaca layar. */
function Selisih({ nilai }: { nilai: number }) {
  const naik = nilai > 0;
  return (
    // Hijau kalau naik, merah kalau turun: arah untung terbaca dari warnanya, bukan hanya dari panah.
    <p
      className={gabung(
        "inline-flex items-center gap-1 rounded-kontrol bg-kertas px-2.5 py-1 text-base font-bold tabular-nums",
        naik ? "text-hijau" : "text-merah",
      )}
    >
      <svg aria-hidden="true" viewBox="0 0 16 16" className={gabung("size-4", !naik && "rotate-180")}>
        <path d="M8 3 13.5 10h-11z" fill="currentColor" />
      </svg>
      <Rupiah nilai={Math.abs(nilai)} className="text-current" />
      <span className="sr-only">{naik ? "naik" : "turun"} dari periode sebelumnya</span>
    </p>
  );
}

/** Hanya kalau ada porsi yang belum terhitung uangnya. */
export function CatatanAngka({ r }: { r: RingkasanPeriode }) {
  if (r.porsiBelumDihitung <= 0) return null;
  return (
    <p className="-mt-1 text-sm text-tinta-redup md:-mt-3">
      {formatAngka(r.porsiBelumDihitung)} porsi belum dihitung uangnya karena harganya belum dipasang.
    </p>
  );
}

/** Seluruh uang dari pembeli dibagi: potongan, kemasan, modal, lalu untung. */
export function UangKeMana({ r, target }: { r: RingkasanPeriode; target: number }) {
  const { rincian } = r.total;
  if (rincian.hargaJual <= 0) return null;
  return (
    <Kartu
      judul="Uangnya ke mana"
      keterangan={
        <>
          Dari <Rupiah nilai={rincian.hargaJual} /> yang dibayar pembeli,{" "}
          {rincian.untung > 0 ? (
            <>
              <Rupiah nilai={rincian.untung} /> jadi untung kamu.
            </>
          ) : (
            "tidak ada yang tersisa jadi untung."
          )}
        </>
      }
    >
      <DonatHarga rincian={rincian} status={statusHarga(r.untungPerPorsi ?? 0, target)} />
    </Kartu>
  );
}

export function PerKanal({ kanal }: { kanal: UntungKanal[] }) {
  const urut = [...kanal].sort((a, b) => b.untung - a.untung);
  return (
    <Kartu judul="Untung per kanal" keterangan="Dari yang paling menghasilkan.">
      <Daftar baris={urut.map((k) => ({ id: k.kanal.id, nama: k.kanal.nama, porsi: k.porsi, untung: k.untung }))} />
    </Kartu>
  );
}

export function PerMenu({ menu }: { menu: UntungMenu[] }) {
  const [semua, setSemua] = useState(false);
  return (
    <Kartu judul="Untung per menu" keterangan="Dari yang paling menghasilkan.">
      <Daftar baris={semua ? menu : menu.slice(0, MENU_AWAL)} />
      {menu.length > MENU_AWAL && (
        <Tombol varian="kedua" penuh className="mt-4" aria-expanded={semua} onClick={() => setSemua(!semua)}>
          {semua ? `Lihat ${MENU_AWAL} teratas` : `Lihat semua ${formatAngka(menu.length)} menu`}
        </Tombol>
      )}
    </Kartu>
  );
}

function Daftar({ baris }: { baris: UntungMenu[] }) {
  return (
    <ul className="-mx-4 divide-y-2 divide-dashed divide-garis sm:-mx-6">
      {baris.map((b) => {
        const warna = b.untung < 0 ? "text-merah" : undefined;
        return (
          <li key={b.id} className="flex items-start justify-between gap-4 px-4 py-3 last:pb-0 sm:px-6">
            <div className="min-w-0">
              <p className="font-semibold break-words">{b.nama}</p>
              <p className="text-sm text-tinta-redup">{formatAngka(b.porsi)} porsi</p>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-base">
                <Rupiah nilai={b.untung} className={warna} />
              </p>
              <p className="text-sm text-tinta-redup">
                <Rupiah nilai={rataPerPorsi(b.untung, b.porsi) ?? 0} className={warna} /> per porsi
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
