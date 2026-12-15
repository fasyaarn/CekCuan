import { describe, expect, it } from "vitest";
import { HPP_GEPREK, KANAL_CONTOH } from "../demo/geprek";
import { hitungUntung, simulasiPromo } from "../pricing";
import type { Kanal } from "../types";
import { bagiHarga, type PembagianHarga } from "./bagian";

const ojol = KANAL_CONTOH[2];
const jumlah = (p: PembagianHarga) => p.biaya.reduce((n, b) => n + b.tertutup, p.untung);

describe("pembagian harga", () => {
  it("geprek Rp17.000 di ojol: komisi 3.400, kemasan 1.500, modal 12.000, untung 100", () => {
    const p = bagiHarga(hitungUntung(17_000, HPP_GEPREK, ojol));
    expect(p.biaya.map((b) => [b.jenis, b.nilai])).toEqual([
      ["potongan", 3_400],
      ["kemasan", 1_500],
      ["modal", 12_000],
    ]);
    expect(p).toMatchObject({ untung: 100, kurang: 0 });
  });

  it("bagian yang nilainya 0 tidak ikut", () => {
    expect(bagiHarga(hitungUntung(17_000, HPP_GEPREK, KANAL_CONTOH[0])).biaya.map((b) => b.jenis)).toEqual(["modal"]);
  });

  it("rugi: modal tidak tertutup penuh, dan kekurangannya sama dengan ruginya", () => {
    // Promo 20% dari Rp21.000: pembeli bayar Rp16.800, rugi Rp60 (contoh di dokumen rencana).
    const promo = simulasiPromo(21_000, 20, HPP_GEPREK, ojol, 3_000);
    const p = bagiHarga({ ...promo, hargaJual: promo.hargaSetelahDiskon });
    expect(p).toMatchObject({ hargaJual: 16_800, untung: 0, kurang: 60 });
    expect(p.biaya.at(-1)).toEqual({ jenis: "modal", nilai: 12_000, tertutup: 11_940 });
  });

  it("jumlah semua bagian selalu sama dengan harga jual, termasuk saat rugi besar", () => {
    const kanal: Kanal[] = [
      ...KANAL_CONTOH,
      { id: "x", nama: "Biaya tetap besar", komisiPersen: 12.5, pajakPersen: 11, biayaTetapPerTransaksi: 5_000, kemasan: 700 },
    ];
    for (const k of kanal) {
      for (const harga of [0, 1, 500, 4_999, 12_000, 16_875, 17_000, 21_000, 1_000_000]) {
        const rincian = hitungUntung(harga, HPP_GEPREK, k);
        const p = bagiHarga(rincian);
        expect(jumlah(p)).toBe(harga);
        expect(p.untung - p.kurang).toBe(rincian.untung);
        expect(p.biaya.every((b) => b.tertutup >= 0)).toBe(true);
      }
    }
  });
});
