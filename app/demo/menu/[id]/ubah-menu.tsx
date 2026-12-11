"use client";

import { useParams, useRouter } from "next/navigation";
import { FormMenu } from "@/components/menu/form-menu";
import { hapusMenu, simpanBahan, simpanMenu } from "@/lib/demo/ubah";
import { DenganDataDemo, TidakDitemukan, tulisDemo } from "../../bagian";

const KE_DAFTAR = "/demo/menu";

export function UbahMenu() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const baru = id === "baru";
  return (
    <DenganDataDemo judul={baru ? "Menu baru" : "Ubah menu"} kembaliKe={KE_DAFTAR}>
      {(data) => {
        const menu = data.menu.find((m) => m.id === id);
        if (!baru && !menu) return <TidakDitemukan judul="Ubah menu" apa="Menu" kembaliKe={KE_DAFTAR} />;
        // Data demo dibaca ulang tiap kali localStorage berubah, jadi bahan baru langsung ikut tampil.
        return (
          <FormMenu
            daftarBahan={data.bahan}
            daftarMenu={data.menu}
            biayaTetap={data.biayaTetap}
            awal={menu}
            kembaliKe={KE_DAFTAR}
            simpanBahan={async (bahan) => tulisDemo(simpanBahan(data, bahan))}
            simpanMenu={async (m) => tulisDemo(simpanMenu(data, m)) ?? router.push(KE_DAFTAR)}
            hapusMenu={async (menuId) => tulisDemo(hapusMenu(data, menuId)) ?? router.push(KE_DAFTAR)}
          />
        );
      }}
    </DenganDataDemo>
  );
}
