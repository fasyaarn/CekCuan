import Link from "next/link";
import { Rupiah } from "@/components/ui";
import { gabung } from "@/components/ui/gabung";
import { formatTanggal, type BatangUntung } from "@/lib/demo/catatan";
import { formatAngka, formatPendek } from "@/lib/format";

/** Tinggi bidang batang, dibagi untung (atas garis nol) dan rugi (bawah garis nol). */
const TINGGI = 250;
/** Ruang untuk angka di ujung batang. */
const RUANG_LABEL = 24;

const namaHari = new Intl.DateTimeFormat("id-ID", { weekday: "short", timeZone: "UTC" });

const rentangMinggu = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", timeZone: "UTC" });

const utc = (tanggal: string) => new Date(`${tanggal}T00:00:00Z`);

/**
 * Untung tiap hari atau tiap minggu. Angkanya langsung di ujung batang, jadi tidak perlu sumbu.
 * Batang harian adalah link ke catatan hari itu; hari tanpa catatan bisa dibuka untuk diisi.
 */
export function GrafikUntung({ batang, dasar }: { batang: BatangUntung[]; dasar: string }) {
  const atas = Math.max(0, ...batang.map((h) => h.untung));
  const bawah = Math.max(0, ...batang.map((h) => -h.untung));
  const puncak = atas > 0 ? batang.findIndex((h) => h.untung === atas) : -1;
  const rentang = atas + bawah || 1;
  const tinggiAtas = (atas / rentang) * TINGGI + RUANG_LABEL;
  const tinggiBawah = bawah > 0 ? (bawah / rentang) * TINGGI + RUANG_LABEL : 0;

  return (
    <ol className="grid auto-cols-fr grid-flow-col">
      {batang.map((h, i) => {
        const terakhir = i === batang.length - 1;
        const harian = h.awal === h.akhir;
        const tercatat = h.hariTercatat > 0;
        const rugi = h.untung < 0;
        const tinggi = Math.max(tercatat ? 3 : 0, (Math.abs(h.untung) / rentang) * TINGGI);
        const namaPendek = !harian
          ? // Hanya boleh pindah baris sebelum tanggal kedua: "25 Nov –" lalu "1 Des".
            rentangMinggu.formatRange(utc(h.awal), utc(h.akhir)).replace(/\s(?!\d)/g, "\u00a0")
          : terakhir
            ? "Kini"
            : namaHari.format(utc(h.awal));
        const namaLengkap = harian ? formatTanggal(h.awal) : `${formatTanggal(h.awal)} sampai ${formatTanggal(h.akhir)}`;
        const label = (
          <span aria-hidden="true" className="text-xs leading-5 font-semibold text-tinta tabular-nums sm:text-sm">
            {formatPendek(h.untung)}
          </span>
        );
        const isi = (
          <>
            <span className="flex w-full flex-col items-center justify-end" style={{ height: tinggiAtas }}>
              {tercatat && !rugi && (
                <>
                  {label}
                  <span
                    className={gabung(
                      "rounded-t-full transition-[height,background-color] duration-200 ease-out",
                      // Yang paling untung lebih tebal dan paling gelap; lainnya biru tua.
                      i === puncak ? "w-3/5 max-w-10 bg-tinta" : "w-2/5 max-w-7 bg-langit-tua group-hover:bg-tinta",
                    )}
                    style={{ height: tinggi }}
                  />
                </>
              )}
              {!tercatat && <span className="mb-1.5 h-0.5 w-3 rounded-full bg-garis" />}
            </span>
            <span className="h-px w-full bg-garis" />
            {bawah > 0 && (
              <span className="flex w-full flex-col items-center" style={{ height: tinggiBawah }}>
                {rugi && (
                  <>
                    <span
                      className="w-2/5 max-w-6 rounded-b-full bg-merah transition-[height] duration-200 ease-out"
                      style={{ height: tinggi }}
                    />
                    {label}
                  </>
                )}
              </span>
            )}

            <span
              aria-hidden="true"
              className={gabung(
                "mt-1.5 text-center text-sm leading-tight",
                terakhir ? "font-bold text-langit-tua" : "text-tinta-redup",
              )}
            >
              {namaPendek}
            </span>

            <span className="sr-only">
              {harian && terakhir ? "Hari ini, " : ""}
              {namaLengkap}:{" "}
              {tercatat
                ? `${rugi ? "rugi" : "untung"} Rp${formatAngka(Math.abs(h.untung))} dari ${formatAngka(h.porsi)} porsi.`
                : "belum dicatat."}
              {harian && (tercatat ? " Buka catatan" : " Isi catatan")}
            </span>

            {/* Angka lengkap saat disorot tetikus atau keyboard. */}
            <span
              aria-hidden="true"
              className={gabung(
                "pointer-events-none absolute bottom-full z-10 mb-1 hidden w-max rounded-kontrol bg-kertas px-3 py-2 text-sm shadow-[0_8px_20px_-6px_rgb(11_37_69/0.35)] group-hover:block group-focus-visible:block",
                i < batang.length / 3 ? "left-0" : i >= (batang.length * 2) / 3 ? "right-0" : "left-1/2 -translate-x-1/2",
              )}
            >
              <span className="block text-tinta-redup">{harian ? namaLengkap : `${h.hariTercatat} hari tercatat`}</span>
              {tercatat ? (
                <span className="block">
                  <Rupiah nilai={h.untung} /> dari {formatAngka(h.porsi)} porsi
                </span>
              ) : (
                <span className="block">Belum dicatat</span>
              )}
            </span>
          </>
        );
        const kelas = "group relative flex flex-col items-center rounded-kontrol pt-1 pb-2";
        return (
          <li key={h.awal} className="min-w-0">
            {harian ? (
              <Link
                href={`${dasar}/catat?tanggal=${h.awal}`}
                className={gabung(kelas, "transition-colors hover:bg-kertas/70")}
              >
                {isi}
              </Link>
            ) : (
              <div className={kelas}>{isi}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
