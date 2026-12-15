"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState, useTransition, type ReactNode } from "react";
import { DuaKolom, InputAngka, InputTeks, Kartu, KerangkaHalaman, Rupiah, Tombol } from "@/components/ui";
import { gabung } from "@/components/ui/gabung";
import {
  catatanPada,
  formatTanggal,
  hariIni,
  hitungUntungRiil,
  periksaCatatan,
  riwayatCatatan,
  type DataCatat,
  type ItemCatatan,
  type UntungRiil,
} from "@/lib/demo/catatan";
import { formatAngka } from "@/lib/format";

interface PropsCatat {
  data: DataCatat;
  kembaliKe: string;
  /** Simpan catatan satu tanggal (items kosong = hapus). Mengembalikan teks galat kalau gagal. */
  onSimpan: (tanggal: string, items: ItemCatatan[]) => string | void | Promise<string | void>;
  /** Pesan di atas isian, mis. biaya yang belum dihitung. */
  pengumuman?: ReactNode;
}

/**
 * Layar catat jualan, dipakai mode demo dan akun. Render hanya di browser: "hari ini" ikut tanggal HP.
 * Ganti tanggal = isian dibaca ulang dari catatan tanggal itu (key ikut tanggal).
 * ?tanggal=YYYY-MM-DD membuka tanggal itu, dipakai grafik di beranda.
 */
export function CatatJualan(props: PropsCatat) {
  const diminta = useSearchParams().get("tanggal");
  return <PilihTanggal key={diminta} {...props} diminta={diminta} />;
}

function PilihTanggal({ diminta, ...props }: PropsCatat & { diminta: string | null }) {
  const [tanggal, setTanggal] = useState(() => {
    const hari = hariIni();
    return diminta && !periksaCatatan(diminta, [], hari) ? diminta : hari;
  });
  return <FormCatat key={tanggal} {...props} tanggal={tanggal} gantiTanggal={setTanggal} />;
}

type Draf = Record<string, number | null>;
const kunci = (menuId: string, kanalId: string) => `${menuId}|${kanalId}`;
type Pesan = { jenis: "info" | "galat"; teks: string };

function FormCatat({
  data,
  kembaliKe,
  onSimpan,
  pengumuman,
  tanggal,
  gantiTanggal,
}: PropsCatat & {
  tanggal: string;
  gantiTanggal: (t: string) => void;
}) {
  const [draf, setDraf] = useState<Draf>(() =>
    Object.fromEntries((catatanPada(data, tanggal)?.items ?? []).map((i) => [kunci(i.menuId, i.kanalId), i.jumlah])),
  );
  const [pesan, setPesan] = useState<Pesan | null>(null);
  const [sibuk, mulai] = useTransition();

  const items = useMemo<ItemCatatan[]>(
    () =>
      data.menu.flatMap((m) =>
        data.kanal.map((k) => ({ menuId: m.id, kanalId: k.id, jumlah: draf[kunci(m.id, k.id)] ?? 0 })),
      ).filter((i) => i.jumlah > 0),
    [data, draf],
  );
  const untung = useMemo(() => hitungUntungRiil(data, items), [data, items]);
  const riwayat = useMemo(
    () => riwayatCatatan(data).filter((r) => r.tanggal !== tanggal).slice(0, 7),
    [data, tanggal],
  );

  const hari = hariIni();
  const sudahAda = catatanPada(data, tanggal) !== undefined;

  function ubah(menuId: string, kanalId: string, n: number | null) {
    setDraf((d) => ({ ...d, [kunci(menuId, kanalId)]: n }));
    setPesan(null);
  }

  function simpan() {
    if (items.length === 0 && !sudahAda) {
      setPesan({ jenis: "galat", teks: "Isi dulu berapa porsi yang terjual, minimal satu kanal." });
      return;
    }
    const galat = periksaCatatan(tanggal, items, hari);
    if (galat) {
      setPesan({ jenis: "galat", teks: galat });
      return;
    }
    setPesan(null);
    mulai(async () => {
      let gagal: string | void;
      try {
        gagal = await onSimpan(tanggal, items);
      } catch {
        gagal = "Catatan belum tersimpan. Cek koneksi internet kamu, lalu coba lagi.";
      }
      setPesan(
        gagal
          ? { jenis: "galat", teks: gagal }
          : { jenis: "info", teks: items.length > 0 ? "Catatan tersimpan." : "Catatan tanggal ini dihapus." },
      );
    });
  }

  function bukaTanggal(t: string) {
    gantiTanggal(t);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <KerangkaHalaman
      judul="Catat jualan"
      keterangan="Tulis berapa porsi yang terjual di tiap kanal. Untungnya langsung dihitung."
      kembaliKe={kembaliKe}
      lebar
      aksiBawah={
        <div className="flex flex-col gap-2">
          {pesan && (
            <p
              role={pesan.jenis === "galat" ? "alert" : "status"}
              className={gabung("text-sm font-medium", pesan.jenis === "galat" ? "text-merah" : "text-tinta")}
            >
              {pesan.teks}
            </p>
          )}
          <div className="flex items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-sm text-tinta-redup tabular-nums">Untung dari {formatAngka(untung.porsi)} porsi</p>
              <Rupiah nilai={untung.untung} ukuran="sedang" className={untung.untung < 0 ? "text-merah" : undefined} />
            </div>
            <Tombol onClick={simpan} disabled={sibuk}>
              {sibuk ? "Menyimpan..." : "Simpan catatan"}
            </Tombol>
          </div>
        </div>
      }
    >
      {pengumuman}

      {/* Dikunci selama menyimpan, supaya isian di layar sama dengan yang tersimpan. */}
      <fieldset disabled={sibuk} className="contents">
        <DuaKolom
          kiri={
            <>
              <InputTeks
                type="date"
                label="Tanggal"
                value={tanggal}
                max={hari}
                onChange={(e) => e.target.value && gantiTanggal(e.target.value)}
                petunjuk={
                  [tanggal === hari && "Hari ini.", sudahAda && "Sudah ada catatan, angkanya bisa kamu ubah."]
                    .filter(Boolean)
                    .join(" ") || undefined
                }
              />

              {data.menu.length === 0 && (
                <Kartu judul="Belum ada menu" keterangan="Tambahkan menu dulu di halaman menu dan bahan." />
              )}

              <div className="grid gap-4 md:grid-cols-2 md:items-start md:gap-6">
                {data.menu.map((m) => (
                  <Kartu key={m.id} judul={m.nama}>
                    <div className="flex flex-col gap-3">
                      {data.kanal.map((k) => {
                        const harga = m.hargaTerpasang?.[k.id];
                        return (
                          <InputAngka
                            key={k.id}
                            jenis="bulat"
                            label={
                              harga === undefined ? (
                                <>
                                  <span className="sr-only">{m.nama}, </span>
                                  {k.nama}
                                </>
                              ) : (
                                <>
                                  <span className="sr-only">{m.nama}, </span>
                                  {k.nama} <span className="font-normal text-tinta-redup">· <Rupiah nilai={harga} /></span>
                                </>
                              )
                            }
                            akhiran="porsi"
                            nilai={draf[kunci(m.id, k.id)] ?? null}
                            onUbah={(n) => ubah(m.id, k.id, n)}
                            petunjuk={
                              harga === undefined ? "Harga di kanal ini belum dipasang, jadi untungnya belum dihitung." : undefined
                            }
                          />
                        );
                      })}
                    </div>
                  </Kartu>
                ))}
              </div>
            </>
          }
          kanan={
            <>
              <KartuUntung untung={untung} judul={tanggal === hari ? "Untung riil hari ini" : `Untung riil ${formatTanggal(tanggal)}`} />

              {untung.saran.length > 0 && <KartuSaran untung={untung} target={data.usaha.targetUntungPerPorsi} />}

              {riwayat.length > 0 && (
                <Kartu judul="Catatan sebelumnya">
                  <ul className="-mx-2 flex flex-col">
                    {riwayat.map((r) => (
                      <li key={r.tanggal}>
                        <button
                          type="button"
                          onClick={() => bukaTanggal(r.tanggal)}
                          className="flex min-h-11 w-full items-center justify-between gap-3 rounded-kontrol px-2 py-2 text-left hover:bg-nila-muda"
                        >
                          <span className="min-w-0">
                            <span className="block font-semibold">{formatTanggal(r.tanggal)}</span>
                            <span className="block text-sm text-tinta-redup tabular-nums">{formatAngka(r.porsi)} porsi</span>
                          </span>
                          <Rupiah nilai={r.untung} />
                        </button>
                      </li>
                    ))}
                  </ul>
                </Kartu>
              )}
            </>
          }
        />
      </fieldset>
    </KerangkaHalaman>
  );
}

function KartuUntung({ untung, judul }: { untung: UntungRiil; judul: string }) {
  return (
    <Kartu judul={judul} keterangan="Sudah dipotong modal bahan, biaya lain, komisi, dan kemasan.">
      {untung.porsi === 0 ? (
        <p className="text-base text-tinta-redup">Isi jumlah porsi yang terjual, untungnya langsung muncul di sini.</p>
      ) : (
        <>
          <Rupiah nilai={untung.untung} ukuran="besar" className={untung.untung < 0 ? "text-merah" : undefined} />
          <p className="mt-1 text-base text-tinta-redup">
            Dari {formatAngka(untung.porsi)} porsi. Uang dari pembeli <span className="whitespace-nowrap"><Rupiah nilai={untung.penjualan} />.</span>
          </p>

          {untung.perKanal.length > 0 && (
            <ul className="mt-4 divide-y divide-garis border-t border-garis">
              {untung.perKanal.map((k) => (
                <li key={k.kanal.id} className="flex items-baseline justify-between gap-3 py-2.5">
                  <span className="min-w-0">
                    <span className="block font-semibold">{k.kanal.nama}</span>
                    <span className="block text-sm text-tinta-redup tabular-nums">{formatAngka(k.porsi)} porsi</span>
                  </span>
                  <Rupiah nilai={k.untung} />
                </li>
              ))}
            </ul>
          )}

          {untung.belumDihitung.length > 0 && (
            <p className="mt-3 text-sm text-tinta-redup">
              Belum dihitung karena harganya belum dipasang:{" "}
              {untung.belumDihitung.map((b) => `${b.menuNama} di ${b.kanalNama} (${formatAngka(b.porsi)} porsi)`).join(", ")}.
            </p>
          )}
        </>
      )}
    </Kartu>
  );
}

function KartuSaran({ untung, target }: { untung: UntungRiil; target: number }) {
  return (
    <Kartu
      judul="Harga yang sebaiknya dinaikkan"
      keterangan={
        <>
          Untung per porsinya di bawah target <span className="whitespace-nowrap"><Rupiah nilai={target} />.</span>
        </>
      }
    >
      <ul className="flex flex-col gap-3">
        {untung.saran.map((s) => (
          <li key={`${s.menuNama}|${s.kanalNama}`} className="rounded-kontrol bg-nila-muda p-3.5">
            <p className="font-semibold">
              {s.menuNama} di {s.kanalNama}
            </p>
            <p className="mt-1 text-base">
              Sekarang <Rupiah nilai={s.hargaSekarang} />, harga minimal <span className="whitespace-nowrap"><Rupiah nilai={s.hargaMinimal} />.</span>
            </p>
            <p className="mt-1 text-sm text-tinta-redup">
              Untung dari {formatAngka(s.porsi)} porsi ini <span className="whitespace-nowrap"><Rupiah nilai={s.untungSekarang} />.</span> Di harga minimal jadi{" "}
              <span className="whitespace-nowrap"><Rupiah nilai={s.untungDiHargaMinimal} />.</span>
            </p>
          </li>
        ))}
      </ul>
    </Kartu>
  );
}
