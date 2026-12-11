"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { Kartu, KerangkaHalaman } from "@/components/ui";
import type { DataDemo } from "@/lib/demo/contoh";
import { simpanDemo } from "@/lib/demo/penyimpanan";
import { hapusBahan, menuPemakai, simpanBahan } from "@/lib/demo/ubah";
import type { Bahan } from "@/lib/types";
import { DenganDataDemo, FormBahan, KonfirmasiHapus, TidakDitemukan } from "../../bagian";

const KE_DAFTAR = "/demo/menu";

export function UbahBahan() {
  const { id } = useParams<{ id: string }>();
  const baru = id === "baru";
  return (
    <DenganDataDemo judul={baru ? "Bahan baru" : "Ubah bahan"} kembaliKe={KE_DAFTAR}>
      {(data) => {
        const bahan = data.bahan.find((b) => b.id === id);
        if (!baru && !bahan) return <TidakDitemukan judul="Ubah bahan" apa="Bahan" kembaliKe={KE_DAFTAR} />;
        return <IsiBahan data={data} awal={bahan} />;
      }}
    </DenganDataDemo>
  );
}

function IsiBahan({ data, awal }: { data: DataDemo; awal?: Bahan }) {
  const router = useRouter();
  const [galat, setGalat] = useState<string | null>(null);
  const pemakai = awal ? menuPemakai(data, awal.id) : [];

  function tulis(dataBaru: DataDemo) {
    if (simpanDemo(dataBaru)) router.push(KE_DAFTAR);
    else setGalat("Browser menolak menyimpan. Matikan mode penyamaran, lalu coba lagi.");
  }

  return (
    <KerangkaHalaman
      judul={awal ? "Ubah bahan" : "Bahan baru"}
      keterangan={
        pemakai.length > 0
          ? `Dipakai di ${pemakai.map((m) => m.nama).join(", ")}. Modal menu itu ikut berubah.`
          : "Tulis harga dan isi sesuai yang kamu beli di pasar."
      }
      kembaliKe={KE_DAFTAR}
    >
      <Kartu>
        <FormBahan
          data={data}
          awal={awal}
          tombolSimpan="Simpan bahan"
          onSimpan={(bahan) => tulis(simpanBahan(data, bahan))}
        />
      </Kartu>

      {galat && (
        <p role="alert" className="text-sm font-medium text-merah">
          {galat}
        </p>
      )}

      {awal &&
        (pemakai.length > 0 ? (
          <p className="text-sm leading-relaxed text-tinta-redup">
            Bahan ini belum bisa dihapus karena masih ada di resep. Keluarkan dulu dari menu yang memakainya.
          </p>
        ) : (
          <div className="mt-2 border-t border-garis pt-5">
            <KonfirmasiHapus
              pertanyaan={`Hapus ${awal.nama} dari bahan belanja?`}
              labelTombol="Hapus bahan"
              labelYakin="Hapus bahan"
              onHapus={() => tulis(hapusBahan(data, awal.id))}
            />
          </div>
        ))}
    </KerangkaHalaman>
  );
}
