import Link from "next/link";
import { IkonTambah, Kartu, KerangkaHalaman, Kisi, Rupiah, kelasTombol } from "@/components/ui";
import { menuPemakai } from "@/lib/demo/ubah";
import { formatAngka } from "@/lib/format";
import { hitungModalBahan } from "@/lib/pricing";
import type { Bahan, Menu } from "@/lib/types";
import { namaSatuan } from "./satuan";

/** Modal bahan satu menu, atau null kalau resepnya belum bisa dihitung. */
function modalBahan(menu: Menu, bahan: Bahan[]): number | null {
  try {
    return hitungModalBahan(menu, bahan);
  } catch {
    return null;
  }
}

/**
 * Daftar menu dan bahan belanja (F3). Tanpa state, jadi bisa dirender di server (/app/menu)
 * maupun di dalam komponen client (mode demo).
 * dasar: awalan link, mis. "/demo" atau "/app".
 */
export function DaftarMenuBahan({
  menu,
  bahan,
  dasar,
  kembaliKe,
}: {
  menu: Menu[];
  bahan: Bahan[];
  dasar: string;
  kembaliKe: string;
}) {
  const bahanUrut = [...bahan].sort((a, b) => a.nama.localeCompare(b.nama, "id"));

  return (
    <KerangkaHalaman
      judul="Menu dan bahan"
      keterangan="Modal per porsi dihitung dari takaran bahan di tiap menu."
      kembaliKe={kembaliKe}
      lebar
      aksiBawah={
        <Link href={`${dasar}/menu/baru`} className={kelasTombol("utama", "normal", true)}>
          <IkonTambah />
          Tambah menu
        </Link>
      }
    >
      <Kisi>
        <Kartu judul="Menu" keterangan={`${formatAngka(menu.length)} menu`}>
          {menu.length === 0 ? (
            <p className="text-base text-tinta-redup">Belum ada menu. Tambahkan menu pertamamu di bawah.</p>
          ) : (
            <ul className="-mx-4 divide-y-2 divide-dashed divide-garis sm:-mx-6">
              {menu.map((m) => {
                const modal = modalBahan(m, bahan);
                return (
                  <li key={m.id}>
                    <Link
                      href={`${dasar}/menu/${m.id}`}
                      className="flex min-h-16 items-center justify-between gap-3 px-4 py-3 hover:bg-langit-muda/60 sm:px-6"
                    >
                      <span className="min-w-0">
                        <span className="block font-semibold">{m.nama}</span>
                        <span className="block text-sm text-tinta-redup">
                          {modal !== null ? (
                            <>
                              Modal bahan <Rupiah nilai={modal} />, {formatAngka(m.resep.length)} bahan
                            </>
                          ) : (
                            <span className="text-merah">Takaran belum lengkap</span>
                          )}
                        </span>
                      </span>
                      <span className="shrink-0 text-sm font-semibold text-langit-tua">Ubah</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </Kartu>

        <Kartu
          judul="Bahan belanja"
          keterangan="Harga sekali beli. Ubah di sini kalau harga di pasar naik."
          aksi={
            <Link href={`${dasar}/bahan/baru`} className={kelasTombol("hantu", "kecil") + " -my-1.5 -mr-2 h-11"}>
              <IkonTambah ukuran={16} />
              Tambah
            </Link>
          }
        >
          {bahanUrut.length === 0 ? (
            <p className="text-base text-tinta-redup">Belum ada bahan. Bahan juga bisa ditambahkan saat membuat menu.</p>
          ) : (
            <ul className="-mx-4 divide-y-2 divide-dashed divide-garis sm:-mx-6">
              {bahanUrut.map((b) => {
                const dipakai = menuPemakai({ menu }, b.id).length;
                return (
                  <li key={b.id}>
                    <Link
                      href={`${dasar}/bahan/${b.id}`}
                      className="flex min-h-14 items-center justify-between gap-3 px-4 py-3 hover:bg-langit-muda/60 sm:px-6"
                    >
                      <span className="min-w-0">
                        <span className="block font-semibold">{b.nama}</span>
                        <span className="block text-sm text-tinta-redup">
                          <Rupiah nilai={b.hargaBeli} /> untuk {formatAngka(b.isiBeli)} {namaSatuan[b.satuan]}
                          {dipakai === 0 ? ", belum dipakai" : ""}
                        </span>
                      </span>
                      <span className="shrink-0 text-sm font-semibold text-langit-tua">Ubah</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </Kartu>
      </Kisi>
    </KerangkaHalaman>
  );
}
