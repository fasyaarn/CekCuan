import { describe, expect, it } from "vitest";
import { salinContoh } from "../demo/contoh";
import { ringkasUsaha } from "../demo/ringkasan";
import { simpanBahan } from "../demo/ubah";
import { hargaNaik, simulasiBahan } from "./bahan";

describe("simulasi bahan naik", () => {
  const data = salinContoh("geprek");
  const ayam = data.bahan.find((b) => b.id === "ayam")!;

  it("hasilnya sama dengan mengubah harga bahan sungguhan", () => {
    for (const bahan of data.bahan) {
      for (const persen of [0, 5, 20, 50, 100]) {
        const harga = hargaNaik(bahan.hargaBeli, persen);
        expect(simulasiBahan(data, { ...bahan, hargaBeli: harga }).sesudah).toEqual(
          ringkasUsaha(simpanBahan(data, { ...bahan, hargaBeli: harga })),
        );
      }
    }
  });

  it("ayam naik 20%: modal geprek naik Rp1.400, ojol jadi rugi", () => {
    const h = simulasiBahan(data, { ...ayam, hargaBeli: hargaNaik(ayam.hargaBeli, 20) });
    const geprek = h.menu.find((m) => m.id === "geprek")!;
    expect(geprek.modalSesudah - geprek.modalSebelum).toBe(1_400);
    const ojol = geprek.kanal.find((k) => k.sebelum.kanal.id === "ojol")!;
    expect(ojol.sebelum.terpasang!.status).toBe("kuning");
    expect(ojol.sesudah.terpasang!).toMatchObject({ status: "merah", untung: -1_300 });
    expect(h.memburuk).toContainEqual(
      expect.objectContaining({ menuId: "geprek", kanalId: "ojol", status: "merah", hargaMinimal: ojol.sesudah.hargaMinimal }),
    );
  });

  it("hanya menampilkan menu yang memakai bahannya, dan tidak mengubah data asli", () => {
    expect(simulasiBahan(data, { ...data.bahan.find((b) => b.id === "teh")!, hargaBeli: 30_000 }).menu.map((m) => m.nama)).toEqual(["Es teh manis"]);
    expect(data).toEqual(salinContoh("geprek"));
  });

  it("harga tetap: tidak ada yang memburuk", () => {
    expect(simulasiBahan(data, ayam).memburuk).toEqual([]);
  });

  it("harga turun: tidak ada yang memburuk, walau masih ada harga yang tipis atau rugi", () => {
    const h = simulasiBahan(data, { ...ayam, hargaBeli: ayam.hargaBeli - 1_000 });
    expect(h.sesudah.hitungStatus.kuning + h.sesudah.hitungStatus.merah).toBeGreaterThan(0);
    expect(h.memburuk).toEqual([]);
  });

  it("isi berkurang dengan harga tetap sama saja dengan bahan naik", () => {
    expect(simulasiBahan(data, { ...ayam, isiBeli: ayam.isiBeli / 2 }).memburuk).toEqual(
      simulasiBahan(data, { ...ayam, hargaBeli: ayam.hargaBeli * 2 }).memburuk,
    );
  });

  it("bahan baru yang belum dipakai: tidak ada peringatan", () => {
    expect(simulasiBahan(data, { ...ayam, id: "baru", hargaBeli: 999_000 }).memburuk).toEqual([]);
  });
});
