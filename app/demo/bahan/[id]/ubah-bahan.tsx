"use client";

import { useParams, useRouter } from "next/navigation";
import { HalamanBahan } from "@/components/menu/halaman-bahan";
import { hapusBahan, simpanBahan } from "@/lib/demo/ubah";
import { DenganDataDemo, TidakDitemukan, tulisDemo } from "../../bagian";

const KE_DAFTAR = "/demo/menu";

export function UbahBahan() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const baru = id === "baru";
  return (
    <DenganDataDemo judul={baru ? "Bahan baru" : "Ubah bahan"} kembaliKe={KE_DAFTAR}>
      {(data) => {
        const bahan = data.bahan.find((b) => b.id === id);
        if (!baru && !bahan) return <TidakDitemukan judul="Ubah bahan" apa="Bahan" kembaliKe={KE_DAFTAR} />;
        return (
          <HalamanBahan
            daftarBahan={data.bahan}
            daftarMenu={data.menu}
            awal={bahan}
            kembaliKe={KE_DAFTAR}
            simpanBahan={async (b) => tulisDemo(simpanBahan(data, b)) ?? router.push(KE_DAFTAR)}
            hapusBahan={async (bahanId) => tulisDemo(hapusBahan(data, bahanId)) ?? router.push(KE_DAFTAR)}
          />
        );
      }}
    </DenganDataDemo>
  );
}
