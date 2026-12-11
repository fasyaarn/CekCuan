"use client";

import Link from "next/link";
import { useMemo } from "react";
import { IkonTambah, Kartu, KerangkaHalaman, Rupiah, kelasTombol } from "@/components/ui";
import { formatAngka } from "@/lib/format";
import type { DataDemo } from "@/lib/demo/contoh";
import { ringkasUsaha } from "@/lib/demo/ringkasan";
import { menuPemakai } from "@/lib/demo/ubah";
import { DenganDataDemo, namaSatuan } from "../bagian";

export function DaftarMenu() {
  return (
    <DenganDataDemo judul="Menu dan bahan" kembaliKe="/demo">
      {(data) => <IsiDaftar data={data} />}
    </DenganDataDemo>
  );
}

function IsiDaftar({ data }: { data: DataDemo }) {
  const ringkasan = useMemo(() => ringkasUsaha(data), [data]);
  const bahanUrut = useMemo(() => [...data.bahan].sort((a, b) => a.nama.localeCompare(b.nama, "id")), [data]);

  return (
    <KerangkaHalaman
      judul="Menu dan bahan"
      keterangan="Modal per porsi dihitung dari takaran bahan di tiap menu."
      kembaliKe="/demo"
      aksiBawah={
        <Link href="/demo/menu/baru" className={kelasTombol("utama", "normal", true)}>
          <IkonTambah />
          Tambah menu
        </Link>
      }
    >
      <Kartu judul="Menu" keterangan={`${formatAngka(data.menu.length)} menu`}>
        {data.menu.length === 0 ? (
          <p className="text-base text-tinta-redup">Belum ada menu. Tambahkan menu pertamamu di bawah.</p>
        ) : (
          <ul className="-mx-4 divide-y divide-garis border-t border-garis sm:-mx-5">
            {ringkasan.menu.map((m) => (
              <li key={m.id}>
                <Link
                  href={`/demo/menu/${m.id}`}
                  className="flex min-h-16 items-center justify-between gap-3 px-4 py-3 hover:bg-nila-muda/60 sm:px-5"
                >
                  <span className="min-w-0">
                    <span className="block font-semibold">{m.nama}</span>
                    <span className="block text-sm text-tinta-redup">
                      {m.lengkap ? (
                        <>
                          Modal bahan <Rupiah nilai={m.modalBahan} />, {formatAngka(m.bahan.length)} bahan
                        </>
                      ) : (
                        <span className="text-merah">Takaran belum lengkap</span>
                      )}
                    </span>
                  </span>
                  <span className="shrink-0 text-sm font-semibold text-nila">Ubah</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Kartu>

      <Kartu
        judul="Bahan belanja"
        keterangan="Harga sekali beli. Ubah di sini kalau harga di pasar naik."
        aksi={
          <Link href="/demo/bahan/baru" className={kelasTombol("hantu", "kecil") + " -my-1.5 -mr-2 h-11"}>
            <IkonTambah ukuran={16} />
            Tambah
          </Link>
        }
      >
        <ul className="-mx-4 divide-y divide-garis border-t border-garis sm:-mx-5">
          {bahanUrut.map((b) => {
            const dipakai = menuPemakai(data, b.id).length;
            return (
              <li key={b.id}>
                <Link
                  href={`/demo/bahan/${b.id}`}
                  className="flex min-h-14 items-center justify-between gap-3 px-4 py-3 hover:bg-nila-muda/60 sm:px-5"
                >
                  <span className="min-w-0">
                    <span className="block font-semibold">{b.nama}</span>
                    <span className="block text-sm text-tinta-redup">
                      <Rupiah nilai={b.hargaBeli} /> untuk {formatAngka(b.isiBeli)} {namaSatuan[b.satuan]}
                      {dipakai === 0 ? ", belum dipakai" : ""}
                    </span>
                  </span>
                  <span className="shrink-0 text-sm font-semibold text-nila">Ubah</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Kartu>
    </KerangkaHalaman>
  );
}
