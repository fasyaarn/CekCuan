import { describe, expect, it } from "vitest";
import { periksaEtalase, rapikanWa } from "./form";
import { tautanPesan, totalPesanan } from "./pesan";

const etalase = {
  nama: "Geprek Contoh",
  nomorWa: "6281234567890",
  menu: [
    { id: "a", nama: "Ayam geprek", harga: 15_500 },
    { id: "b", nama: "Es teh", harga: 4_000 },
  ],
};

describe("etalase", () => {
  it("nomor WA diubah ke format 62", () => {
    for (const n of ["0812-3456-7890", "+62 812 3456 7890", "81234567890"]) {
      expect(rapikanWa(n)).toBe("6281234567890");
    }
  });

  it("menolak nama kosong, alamat berspasi, dan nomor pendek", () => {
    const g = periksaEtalase({ nama: " ", slug: "Geprek Sari", nomorWa: "123", kanalId: "" });
    expect(Object.keys(g).sort()).toEqual(["nama", "nomorWa", "slug"]);
    expect(periksaEtalase({ nama: "Geprek", slug: "geprek-sari", nomorWa: "081234567890", kanalId: "" })).toEqual({});
  });

  it("pesan WA hanya berisi menu yang dipilih, dengan total", () => {
    expect(totalPesanan(etalase.menu, { a: 2 })).toBe(31_000);
    const tautan = tautanPesan(etalase, { a: 2, b: 0 });
    const teks = decodeURIComponent(tautan.split("?text=")[1]);
    expect(tautan.startsWith("https://wa.me/6281234567890?")).toBe(true);
    expect(teks).toContain("2x Ayam geprek (Rp31.000)");
    expect(teks).toContain("Total: Rp31.000");
    expect(teks).not.toContain("Es teh");
  });
});
