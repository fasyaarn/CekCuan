import { describe, expect, it } from "vitest";
import { salinContoh } from "./contoh";
import { ringkasUsaha } from "./ringkasan";
import { adaGalat, hapusBahan, hapusMenu, menuPemakai, periksaBahan, periksaMenu, simpanBahan, simpanMenu } from "./ubah";

describe("ubah menu", () => {
  it("menambah menu baru dan langsung bisa dihitung", () => {
    const data = salinContoh("geprek");
    const baru = simpanMenu(data, {
      id: "nasi",
      nama: "Nasi putih",
      resep: [{ bahanId: "beras", takaran: 100 }],
    });
    expect(baru.menu).toHaveLength(data.menu.length + 1);
    const nasi = ringkasUsaha(baru).menu.find((m) => m.id === "nasi")!;
    expect(nasi.lengkap && nasi.modalBahan).toBe(1_200);
    // Data lama tidak berubah (fungsi murni).
    expect(data.menu.some((m) => m.id === "nasi")).toBe(false);
  });

  it("mengganti menu dengan id yang sama, tidak menambah", () => {
    const data = salinContoh("geprek");
    const ganti = simpanMenu(data, { ...data.menu[0], nama: "Geprek level 5" });
    expect(ganti.menu).toHaveLength(data.menu.length);
    expect(ganti.menu[0].nama).toBe("Geprek level 5");
  });

  it("menghapus menu beserta catatan jualannya", () => {
    const data = salinContoh("geprek");
    data.catatan = [
      {
        id: "c1",
        tanggal: "2026-12-10",
        items: [
          { menuId: "geprek", kanalId: "ojol", jumlah: 20 },
          { menuId: "es-teh", kanalId: "ojol", jumlah: 5 },
        ],
      },
    ];
    const hasil = hapusMenu(data, "geprek");
    expect(hasil.menu.some((m) => m.id === "geprek")).toBe(false);
    expect(hasil.catatan[0].items).toEqual([{ menuId: "es-teh", kanalId: "ojol", jumlah: 5 }]);
  });
});

describe("ubah bahan", () => {
  it("harga bahan naik, modal menu yang memakainya ikut naik", () => {
    const data = salinContoh("geprek");
    const ayam = data.bahan.find((b) => b.id === "ayam")!;
    const naik = simpanBahan(data, { ...ayam, hargaBeli: 40_000 });
    const geprek = ringkasUsaha(naik).menu.find((m) => m.id === "geprek")!;
    // Ayam 200 g: Rp7.000 → Rp8.000
    expect(geprek.lengkap && geprek.modalBahan).toBe(11_000);
  });

  it("bahan yang masih dipakai di resep tidak bisa dihapus", () => {
    const data = salinContoh("geprek");
    expect(menuPemakai(data, "ayam").map((m) => m.id)).toEqual(["geprek", "geprek-keju"]);
    expect(() => hapusBahan(data, "ayam")).toThrow();
  });

  it("bahan yang tidak dipakai bisa dihapus", () => {
    const data = simpanBahan(salinContoh("geprek"), {
      id: "minyak",
      nama: "Minyak",
      satuan: "ml",
      hargaBeli: 20_000,
      isiBeli: 1000,
    });
    expect(hapusBahan(data, "minyak").bahan.some((b) => b.id === "minyak")).toBe(false);
  });
});

describe("validasi", () => {
  const data = salinContoh("geprek");

  it("bahan: nama, harga, dan isi wajib; nama tidak boleh kembar", () => {
    const g = periksaBahan({ nama: "  ", satuan: "gram", hargaBeli: null, isiBeli: 0 }, data);
    expect(Object.keys(g).sort()).toEqual(["hargaBeli", "isiBeli", "nama"]);
    expect(periksaBahan({ nama: "ayam", satuan: "gram", hargaBeli: 1, isiBeli: 1 }, data).nama).toMatch(/sudah ada/);
    // Mengubah bahan sendiri dengan nama yang sama boleh.
    expect(adaGalat(periksaBahan({ nama: "Ayam", satuan: "gram", hargaBeli: 1, isiBeli: 1 }, data, "ayam"))).toBe(false);
  });

  it("harga bahan 0 boleh (mis. dapat gratis)", () => {
    expect(adaGalat(periksaBahan({ nama: "Daun salam", satuan: "pcs", hargaBeli: 0, isiBeli: 10 }, data))).toBe(false);
  });

  it("menu: nama wajib, minimal satu bahan, takaran di atas 0", () => {
    const kosong = periksaMenu({ nama: "", resep: [] }, data);
    expect(kosong.nama).toBeDefined();
    expect(kosong.resep).toBeDefined();

    const takaranKosong = periksaMenu({ nama: "Baru", resep: [{ bahanId: "ayam", takaran: null }] }, data);
    expect(takaranKosong.takaran.ayam).toBeDefined();
    expect(adaGalat(takaranKosong)).toBe(true);

    expect(adaGalat(periksaMenu({ nama: "Baru", resep: [{ bahanId: "ayam", takaran: 100 }] }, data))).toBe(false);
  });
});
