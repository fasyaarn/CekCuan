import { describe, expect, it } from "vitest";
import { hitungModalBahan } from "../pricing";
import { dariBarisBahan, dariBarisMenu } from "./menu";

describe("baris Supabase ke tipe aplikasi", () => {
  it("bahan: kolom snake_case jadi camelCase, isi_beli (numeric) jadi number", () => {
    expect(
      dariBarisBahan({ id: "b1", nama: "Ayam", satuan: "gram", harga_beli: 35_000, isi_beli: "1000" as unknown as number }),
    ).toEqual({ id: "b1", nama: "Ayam", satuan: "gram", hargaBeli: 35_000, isiBeli: 1000 });
  });

  it("menu: resep dan harga terpasang per kanal; tanpa harga, hargaTerpasang tidak ada", () => {
    const menu = dariBarisMenu({
      id: "m1",
      nama: "Ayam geprek",
      item_resep: [{ bahan_id: "b1", takaran: 200 }],
      harga_terpasang: [
        { kanal_id: "k1", harga: 17_000 },
        { kanal_id: "k2", harga: 20_000 },
      ],
    });
    expect(menu).toEqual({
      id: "m1",
      nama: "Ayam geprek",
      resep: [{ bahanId: "b1", takaran: 200 }],
      hargaTerpasang: { k1: 17_000, k2: 20_000 },
    });
    expect(dariBarisMenu({ id: "m2", nama: "Es teh", item_resep: [], harga_terpasang: [] })).not.toHaveProperty(
      "hargaTerpasang",
    );
  });

  it("hasilnya langsung bisa dihitung lib/pricing", () => {
    const bahan = [dariBarisBahan({ id: "b1", nama: "Ayam", satuan: "gram", harga_beli: 35_000, isi_beli: 1000 })];
    const menu = dariBarisMenu({ id: "m1", nama: "Geprek", item_resep: [{ bahan_id: "b1", takaran: 200 }], harga_terpasang: [] });
    expect(hitungModalBahan(menu, bahan)).toBe(7_000);
  });
});
