import { describe, expect, it } from "vitest";
import { formatPendek } from "../format";
import { hargaBermasalah, mundurHari, ringkasPeriode } from "./catatan";
import { DAFTAR_CONTOH, mulaiContoh, salinContoh } from "./contoh";
import { ringkasUsaha } from "./ringkasan";
import { pasangHarga } from "./ubah";

const HARI = "2026-12-15";
const catat = (tanggal: string, kanalId: string, jumlah: number, menuId = "geprek") => ({
  id: tanggal,
  tanggal,
  items: [{ menuId, kanalId, jumlah }],
});

describe("ringkasan 7 hari", () => {
  it("tanpa catatan: tujuh hari kosong, semua nol", () => {
    const m = ringkasPeriode(salinContoh("geprek"), HARI, "7hari");
    expect(m.batang.map((h) => h.awal)).toEqual([
      "2026-12-09", "2026-12-10", "2026-12-11", "2026-12-12", "2026-12-13", "2026-12-14", "2026-12-15",
    ]);
    expect(m).toMatchObject({
      hariTercatat: 0,
      total: { porsi: 0, untung: 0 },
      untungPerPorsi: null,
      tambahan: 0,
      porsiBelumDihitung: 0,
      sebelumnya: null,
    });
  });

  it("hari di luar tujuh hari tidak ikut", () => {
    const data = {
      ...salinContoh("geprek"),
      catatan: [catat("2026-12-08", "offline", 99), catat("2026-12-09", "offline", 2), catat("2026-12-16", "offline", 99)],
    };
    const m = ringkasPeriode(data, HARI, "7hari");
    expect(m).toMatchObject({ hariTercatat: 1, total: { porsi: 2, untung: 10_000 } });
  });

  it("hari rugi mengurangi total, dan tambahan dihitung dari harga minimal", () => {
    // Es teh lewat WA rugi Rp670 per porsi, geprek lewat ojol untung Rp100 (di Rp21.000 jadi Rp3.300).
    const data = {
      ...salinContoh("geprek"),
      catatan: [catat("2026-12-14", "wa", 10, "es-teh"), catat(HARI, "ojol", 20)],
    };
    const m = ringkasPeriode(data, HARI, "7hari");
    expect(m.batang[5].untung).toBe(-6_700);
    expect(m.batang[6].untung).toBe(2_000);
    expect(m.total.untung).toBe(-4_700);
    expect(m.total.perKanal.map((k) => k.untung)).toEqual([-6_700, 2_000]);
    expect(m.total.perMenu.map((x) => x.untung)).toEqual([2_000, -6_700]);
    expect(m.tambahan).toBeGreaterThanOrEqual(64_000);
  });

  it("total sama dengan jumlah tujuh hari, juga di atas Rp1.000.000", () => {
    const data = {
      ...salinContoh("geprek"),
      catatan: Array.from({ length: 7 }, (_, i) => catat(mundurHari(HARI, i), "offline", 100 + i)),
    };
    const m = ringkasPeriode(data, HARI, "7hari");
    expect(m.total.untung).toBe(m.batang.reduce((n, h) => n + h.untung, 0));
    expect(m.total.untung).toBe(721 * 5_000);
    expect(m.untungPerPorsi).toBe(5_000);
  });

  it("mundur melewati pergantian bulan dan tahun", () => {
    expect(mundurHari("2027-01-02", 3)).toBe("2026-12-30");
  });
});

describe("rekapan", () => {
  const jumlah = (d: { untung: number }[]) => d.reduce((n, x) => n + x.untung, 0);

  it("grafik, per kanal, per menu, dan rincian uang semuanya sama dengan untung total", () => {
    for (const c of DAFTAR_CONTOH) {
      for (const periode of ["7hari", "4minggu"] as const) {
        const { batang, total } = ringkasPeriode(mulaiContoh(c.id, HARI), HARI, periode);
        expect(jumlah(batang)).toBe(total.untung);
        expect(jumlah(total.perKanal)).toBe(total.untung);
        expect(jumlah(total.perMenu)).toBe(total.untung);
        const r = total.rincian;
        expect(r.hargaJual).toBe(total.penjualan);
        expect(r.komisi + r.pajak + r.biayaTetap + r.kemasan + r.hpp + r.untung).toBe(total.penjualan);
      }
    }
  });

  it("batang 4 minggu masing-masing tujuh hari, berurutan tanpa celah", () => {
    const { batang } = ringkasPeriode(salinContoh("geprek"), HARI, "4minggu");
    expect(batang.map((b) => [b.awal, b.akhir])).toEqual([
      ["2026-11-18", "2026-11-24"],
      ["2026-11-25", "2026-12-01"],
      ["2026-12-02", "2026-12-08"],
      ["2026-12-09", "2026-12-15"],
    ]);
  });

  it("batang 3 bulan masing-masing 30 hari, berurutan tanpa celah, dan jumlahnya sama dengan total", () => {
    const data = {
      ...salinContoh("geprek"),
      catatan: [catat("2026-09-17", "offline", 1), catat("2026-10-20", "offline", 2), catat(HARI, "offline", 3), catat("2026-09-16", "offline", 99)],
    };
    const { batang, total, hariTercatat } = ringkasPeriode(data, HARI, "3bulan");
    expect(batang.map((b) => [b.awal, b.akhir])).toEqual([
      ["2026-09-17", "2026-10-16"],
      ["2026-10-17", "2026-11-15"],
      ["2026-11-16", "2026-12-15"],
    ]);
    expect(batang.map((b) => b.porsi)).toEqual([1, 2, 3]);
    expect(batang.reduce((n, b) => n + b.untung, 0)).toBe(total.untung);
    expect(hariTercatat).toBe(3);
  });

  it("periode sebelumnya sama panjang dan tepat sebelum periode ini", () => {
    const data = {
      ...salinContoh("geprek"),
      catatan: [catat("2026-12-08", "offline", 1), catat("2026-12-02", "offline", 2), catat("2026-12-01", "offline", 50)],
    };
    expect(ringkasPeriode(data, HARI, "7hari").sebelumnya).toEqual({ untung: 15_000, hariTercatat: 2 });
    expect(ringkasPeriode(data, HARI, "4minggu").sebelumnya).toBeNull();
  });

  it("porsi tanpa harga terpasang tidak ikut rata-rata", () => {
    const data = {
      ...pasangHarga(salinContoh("geprek"), "geprek", { offline: 17_000, ojol: null }),
      catatan: [catat(HARI, "offline", 4), catat("2026-12-14", "ojol", 6)],
    };
    const m = ringkasPeriode(data, HARI, "7hari");
    expect(m).toMatchObject({ porsiBelumDihitung: 6, untungPerPorsi: 5_000, total: { porsi: 10, untung: 20_000 } });
  });
});

describe("contoh demo", () => {
  it("semua periode terisi di semua contoh, hari ini kosong", () => {
    for (const c of DAFTAR_CONTOH) {
      const data = mulaiContoh(c.id, HARI);
      const m = ringkasPeriode(data, HARI, "7hari");
      expect(m.batang.map((h) => h.hariTercatat)).toEqual([1, 1, 1, 1, 1, 1, 0]);
      expect(m.sebelumnya?.hariTercatat).toBe(7);
      const b = ringkasPeriode(data, HARI, "4minggu");
      expect(b.batang.map((h) => h.hariTercatat)).toEqual([7, 7, 7, 6]);
      const t = ringkasPeriode(data, HARI, "3bulan");
      expect(t.batang.map((h) => h.hariTercatat)).toEqual([30, 30, 29]);
      for (const p of [m, b, t]) {
        expect(p.porsiBelumDihitung).toBe(0);
        expect(p.total.untung).toBeGreaterThan(0);
        expect(p.tambahan).toBeGreaterThan(0);
      }
    }
  });
});

describe("harga bermasalah", () => {
  it("yang paling rugi dulu, yang aman tidak ikut", () => {
    const h = hargaBermasalah(ringkasUsaha(salinContoh("geprek")));
    expect(h).toHaveLength(5);
    expect(h[0]).toMatchObject({ menuNama: "Es teh manis", kanalId: "ojol", status: "merah" });
    expect(h.every((x) => x.status !== "hijau")).toBe(true);
  });

  it("memasang harga minimal membuatnya hilang dari daftar", () => {
    const data = salinContoh("geprek");
    const menu = ringkasUsaha(data).menu.find((m) => m.id === "geprek")!;
    if (!menu.lengkap) throw new Error("menu contoh harus lengkap");
    const isian = Object.fromEntries(menu.kanal.map((b) => [b.kanal.id, b.hargaMinimal]));
    const sesudah = hargaBermasalah(ringkasUsaha(pasangHarga(data, "geprek", isian)));
    expect(sesudah.some((x) => x.menuId === "geprek")).toBe(false);
  });

  it("harga null berarti tidak dijual di kanal itu", () => {
    const d = pasangHarga(salinContoh("geprek"), "geprek", { offline: 17_000, ojol: null });
    expect(d.menu[0].hargaTerpasang).toEqual({ offline: 17_000 });
  });
});

describe("label grafik", () => {
  it("dipendekkan", () => {
    expect([850, 215_400, 999_600, 1_250_000, -6_700].map(formatPendek)).toEqual(["850", "215rb", "1jt", "1,3jt", "−7rb"]);
  });
});
