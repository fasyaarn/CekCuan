import { describe, expect, it } from "vitest";
import { DAFTAR_CONTOH, salinContoh } from "./contoh";
import { HPP_GEPREK, MODAL_BAHAN_GEPREK } from "./geprek";
import { uraikan } from "./penyimpanan";
import { ringkasUsaha } from "./ringkasan";

describe("contoh usaha", () => {
  it.each(DAFTAR_CONTOH.map((c) => [c.id, c] as const))("%s bisa dihitung tanpa galat", (_, c) => {
    const { menu } = ringkasUsaha(c.data);
    expect(menu.length).toBeGreaterThan(0);
    for (const m of menu) expect(m.lengkap).toBe(true);
  });

  it.each(DAFTAR_CONTOH.map((c) => [c.id, c] as const))(
    "%s menunjukkan masalahnya: ada harga yang belum aman",
    (_, c) => {
      const { hitungStatus } = ringkasUsaha(c.data);
      expect(hitungStatus.merah + hitungStatus.kuning).toBeGreaterThan(0);
    },
  );

  it("geprek sama dengan landing page: modal Rp10.000, HPP Rp12.000, ojol untung Rp100", () => {
    const geprek = ringkasUsaha(salinContoh("geprek")).menu[0];
    if (!geprek.lengkap) throw new Error(geprek.galat);
    expect(geprek.modalBahan).toBe(MODAL_BAHAN_GEPREK);
    expect(geprek.hpp).toBe(HPP_GEPREK);
    const ojol = geprek.kanal.find((k) => k.kanal.id === "ojol")!;
    expect(ojol.terpasang).toMatchObject({
      harga: 17_000,
      untung: 100,
      status: "kuning",
      rincian: { hargaJual: 17_000, komisi: 3_400, kemasan: 1_500, hpp: 12_000, untung: 100 },
    });
    expect(ojol.hargaMinimal).toBe(21_000);
  });

  it("rincian bahan per menu dijumlah sama dengan modal bahan (selisih pembulatan ke atas saja)", () => {
    for (const c of DAFTAR_CONTOH) {
      for (const m of ringkasUsaha(c.data).menu) {
        if (!m.lengkap) continue;
        const jumlah = m.bahan.reduce((t, b) => t + b.biaya, 0);
        expect(jumlah).toBeGreaterThanOrEqual(m.modalBahan);
        expect(jumlah - m.modalBahan).toBeLessThan(m.bahan.length);
      }
    }
  });

  it("salinContoh memberi salinan, bukan aslinya", () => {
    const salinan = salinContoh("kopi");
    salinan.menu[0].nama = "diubah";
    expect(salinContoh("kopi").menu[0].nama).not.toBe("diubah");
  });

  it("menu dengan angka rusak ditandai belum lengkap, menu lain tetap dihitung", () => {
    const data = salinContoh("seblak");
    data.menu[0].resep.push({ bahanId: "tidak-ada", takaran: 1 });
    const { menu } = ringkasUsaha(data);
    expect(menu[0].lengkap).toBe(false);
    expect(menu[1].lengkap).toBe(true);
  });
});

describe("penyimpanan demo", () => {
  it("membaca data yang valid", () => {
    const data = salinContoh("geprek");
    expect(uraikan(JSON.stringify(data))).toEqual(data);
  });

  it("menganggap kosong: tidak ada, JSON rusak, versi lain, bentuk salah", () => {
    expect(uraikan(null)).toBeNull();
    expect(uraikan("{bukan json")).toBeNull();
    expect(uraikan(JSON.stringify({ ...salinContoh("geprek"), versi: 2 }))).toBeNull();
    expect(uraikan(JSON.stringify({ versi: 1, usaha: {}, menu: "x" }))).toBeNull();
  });
});
