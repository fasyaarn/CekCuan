"use client";

import { DaftarMenuBahan } from "@/components/menu/daftar-menu";
import { DenganDataDemo } from "../bagian";

export function DaftarMenu() {
  return (
    <DenganDataDemo judul="Menu dan bahan" kembaliKe="/demo">
      {(data) => <DaftarMenuBahan menu={data.menu} bahan={data.bahan} dasar="/demo" kembaliKe="/demo" />}
    </DenganDataDemo>
  );
}
