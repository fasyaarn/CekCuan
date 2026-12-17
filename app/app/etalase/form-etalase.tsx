"use client";

import Link from "next/link";
import { useState, useTransition, type FormEvent } from "react";
import { Pilihan } from "@/components/menu/bagian";
import { DuaKolom, InputTeks, Kartu, Tombol, kelasTombol } from "@/components/ui";
import { periksaEtalase, type IsianEtalase } from "@/lib/etalase/form";
import { simpanEtalase } from "./aksi";

export function FormEtalase({
  awal,
  slugTayang,
  kanal,
}: {
  awal: IsianEtalase;
  slugTayang: string | null;
  kanal: { id: string; nama: string }[];
}) {
  const [isian, setIsian] = useState(awal);
  const [galat, setGalat] = useState<Partial<Record<keyof IsianEtalase, string>>>({});
  const [pesan, setPesan] = useState<string>();
  const [sedangSimpan, mulaiSimpan] = useTransition();

  if (kanal.length === 0) {
    return (
      <Kartu judul="Atur kanal jualan dulu" keterangan="Harga di etalase diambil dari salah satu kanal jualan kamu.">
        <Link href="/app/kanal" className={kelasTombol("utama", "normal", true)}>
          Atur kanal
        </Link>
      </Kartu>
    );
  }

  function ubah(kolom: keyof IsianEtalase, nilai: string) {
    setIsian((s) => ({ ...s, [kolom]: nilai }));
    setGalat((g) => ({ ...g, [kolom]: undefined }));
  }

  function simpan(e: FormEvent) {
    e.preventDefault();
    const g = periksaEtalase(isian);
    setPesan(undefined);
    setGalat(g);
    if (Object.keys(g).length > 0) return;
    mulaiSimpan(async () => {
      const h = await simpanEtalase(isian);
      if ("berhasil" in h) {
        setPesan(isian.kanalId ? "Tersimpan." : "Tersimpan, tapi etalasenya belum tampil. Pilih harga di \"Harga yang ditampilkan\", lalu simpan lagi.");
        return;
      }
      setPesan(h.galat);
      if (h.galatKolom) setGalat(h.galatKolom);
    });
  }

  return (
    <DuaKolom
      sempit="kiri"
      menempel
      kiri={
        slugTayang ? (
          <Kartu judul="Etalase kamu sudah tayang" keterangan={`Bagikan alamat /toko/${slugTayang} ke pembeli.`}>
            <Link href={`/toko/${slugTayang}`} className={kelasTombol("kedua", "normal", true)}>
              Lihat etalase
            </Link>
          </Kartu>
        ) : (
          <Kartu
            judul="Etalase belum tayang"
            keterangan="Isi nomor WhatsApp, pilih harga yang ditampilkan, lalu simpan. Pembeli langsung bisa membukanya."
          />
        )
      }
      kanan={
        <Kartu>
          <form onSubmit={simpan} className="flex flex-col gap-4" noValidate>
            <InputTeks label="Nama usaha" value={isian.nama} onChange={(e) => ubah("nama", e.target.value)} galat={galat.nama} />
            <InputTeks
              label="Alamat etalase"
              value={isian.slug}
              onChange={(e) => ubah("slug", e.target.value.toLowerCase().replace(/\s+/g, "-"))}
              petunjuk={<>Jadinya /toko/{isian.slug || "nama-usaha"}</>}
              galat={galat.slug}
              autoCapitalize="none"
            />
            <InputTeks
              label="Nomor WhatsApp"
              type="tel"
              value={isian.nomorWa}
              onChange={(e) => ubah("nomorWa", e.target.value)}
              petunjuk="Nomor ini terlihat oleh siapa pun yang membuka etalase."
              galat={galat.nomorWa}
            />
            <Pilihan
              label="Harga yang ditampilkan"
              value={isian.kanalId}
              onChange={(e) => ubah("kanalId", e.target.value)}
              petunjuk="Menu yang belum punya harga di kanal ini tidak ikut tampil."
            >
              <option value="">Jangan tampilkan etalase</option>
              {kanal.map((k) => (
                <option key={k.id} value={k.id}>
                  Harga {k.nama}
                </option>
              ))}
            </Pilihan>
            {pesan && (
              <p role="status" className="text-sm font-medium">
                {pesan}
              </p>
            )}
            <Tombol type="submit" penuh disabled={sedangSimpan}>
              {sedangSimpan ? "Menyimpan..." : "Simpan etalase"}
            </Tombol>
          </form>
        </Kartu>
      }
    />
  );
}
