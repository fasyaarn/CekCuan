import { describe, expect, it } from "vitest";
import { KANAL_CONTOH } from "../demo/geprek";
import { simulasiPromo } from "../pricing";
import { periksaPromo } from "./form";

describe("simulator promo", () => {
  it("isian lengkap lolos; diskon 0 boleh", () => {
    expect(periksaPromo({ harga: 21_000, diskon: 20 })).toEqual({});
    expect(periksaPromo({ harga: 21_000, diskon: 0 })).toEqual({});
    expect(periksaPromo({ harga: 21_000, diskon: 12.5 })).toEqual({});
  });

  it("kosong, minus, desimal, dan lebih dari 100% ditolak", () => {
    expect(Object.keys(periksaPromo({ harga: null, diskon: null })).sort()).toEqual(["diskon", "harga"]);
    expect(Object.keys(periksaPromo({ harga: 1500.5, diskon: 120 })).sort()).toEqual(["diskon", "harga"]);
    expect(Object.keys(periksaPromo({ harga: 0, diskon: -5 })).sort()).toEqual(["diskon", "harga"]);
  });

  it("contoh rencana: geprek Rp21.000 diskon 20% di ojol rugi Rp60", () => {
    const ojol = KANAL_CONTOH[2];
    expect(simulasiPromo(21_000, 20, 12_000, ojol, 3_000)).toMatchObject({ untung: -60, status: "merah" });
  });
});
