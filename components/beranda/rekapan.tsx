import { useState, type ReactNode } from "react";
import { DonatHarga, Kartu, Rupiah, Tombol } from "@/components/ui";
import { rataPerPorsi, type RingkasanPeriode, type UntungKanal, type UntungMenu } from "@/lib/demo/catatan";
import { formatAngka } from "@/lib/format";
import { statusHarga } from "@/lib/pricing";

/** Menu teratas yang langsung tampil; sisanya dibuka lewat tombol. */
const MENU_AWAL = 5;

/** Hasil periode ini dalam empat kartu angka. */
export function AngkaUtama({ r }: { r: RingkasanPeriode }) {
  const { untung, porsi, penjualan } = r.total;
  const rugi = untung < 0;
  return (
    <div>
      <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
        {/* Di HP dua angka terpanjang mendapat satu baris penuh. */}
        <Angka nama={rugi ? "Rugi" : "Untung"} gelap={!rugi} className="col-span-2 sm:col-span-1">
          <Rupiah nilai={Math.abs(untung)} ukuran="sedang" className={rugi ? "text-merah" : undefined} />
        </Angka>
        <Angka nama="Uang dari pembeli" className="col-span-2 sm:col-span-1">
          <Rupiah nilai={penjualan} ukuran="sedang" />
        </Angka>
        <Angka nama="Porsi terjual">{formatAngka(porsi)}</Angka>
        <Angka nama={rugi ? "Rata-rata rugi per porsi" : "Rata-rata untung per porsi"}>
          {r.untungPerPorsi === null ? "Belum ada" : <Rupiah nilai={Math.abs(r.untungPerPorsi)} ukuran="sedang" />}
        </Angka>
      </div>
      <p className="mt-3 text-sm text-tinta-redup">
        {r.sebelumnya && (
          <>
            Periode sebelumnya {r.sebelumnya.untung < 0 ? "rugi" : "untung"}{" "}
            <Rupiah nilai={Math.abs(r.sebelumnya.untung)} /> dari {formatAngka(r.sebelumnya.hariTercatat)} hari
            tercatat.{" "}
          </>
        )}
        Dihitung dengan harga dan modal sekarang.
        {r.porsiBelumDihitung > 0 && (
          <> {formatAngka(r.porsiBelumDihitung)} porsi belum dihitung uangnya karena harganya belum dipasang.</>
        )}
      </p>
    </div>
  );
}

function Angka({
  nama,
  gelap,
  className,
  children,
}: {
  nama: string;
  gelap?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Kartu gelap={gelap} className={className}>
      <dl className="flex h-full flex-col justify-between gap-1.5">
        <dt className="text-sm text-tinta-redup">{nama}</dt>
        <dd className="text-2xl font-semibold tracking-tight tabular-nums">{children}</dd>
      </dl>
    </Kartu>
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
    <ul className="-mx-4 sm:-mx-5">
      {baris.map((b) => {
        const warna = b.untung < 0 ? "text-merah" : undefined;
        return (
          <li key={b.id} className="flex items-start justify-between gap-4 px-4 py-3 last:pb-0 sm:px-5">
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
