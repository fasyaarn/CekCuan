import { describe, expect, it } from "vitest";
import { catatanPada, formatTanggal, hariIni, hitungUntungRiil, periksaCatatan, riwayatCatatan, simpanCatatanHari } from "./catatan";
import { salinContoh } from "./contoh";

// Geprek: HPP Rp12.000, semua kanal Rp17.000, target untung Rp3.000.
// Untung per porsi: jual langsung Rp5.000, WA Rp3.500 (kemasan Rp1.500), ojol Rp100.
const jualan = [
  { menuId: "geprek", kanalId: "offline", jumlah: 10 },
  { menuId: "geprek", kanalId: "wa", jumlah: 5 },
  { menuId: "geprek", kanalId: "ojol", jumlah: 20 },
];

describe("untung riil", () => {
  it("menjumlah untung per porsi × jumlah, per kanal dan total", () => {
    const u = hitungUntungRiil(salinContoh("geprek"), jualan);
    expect(u.porsi).toBe(35);
    expect(u.penjualan).toBe(595_000);
    expect(u.untung).toBe(50_000 + 17_500 + 2_000);
    expect(u.perKanal.map((k) => [k.kanal.id, k.porsi, k.untung])).toEqual([
      ["offline", 10, 50_000],
      ["wa", 5, 17_500],
      ["ojol", 20, 2_000],
    ]);
  });

  it("saran harga hanya untuk yang di bawah target: ojol ke Rp21.000", () => {
    const [s, ...lain] = hitungUntungRiil(salinContoh("geprek"), jualan).saran;
    expect(lain).toEqual([]);
    expect(s).toMatchObject({ kanalNama: "Ojol, komisi 20%", porsi: 20, hargaSekarang: 17_000, hargaMinimal: 21_000 });
    // Di Rp21.000: 21.000 − 4.200 komisi − 12.000 HPP − 1.500 kemasan = Rp3.300 per porsi.
    expect(s.untungSekarang).toBe(2_000);
    expect(s.untungDiHargaMinimal).toBe(66_000);
  });

  it("jualan tanpa harga terpasang tidak ikut dijumlah, tapi dicatat", () => {
    const d = salinContoh("geprek");
    delete d.menu[0].hargaTerpasang!.ojol;
    const u = hitungUntungRiil(d, jualan);
    expect(u.porsi).toBe(35);
    expect(u.untung).toBe(67_500);
    expect(u.belumDihitung).toEqual([{ menuNama: "Ayam geprek", kanalNama: "Ojol, komisi 20%", porsi: 20 }]);
  });

  it("mengabaikan menu atau kanal yang sudah tidak ada, dan jumlah 0", () => {
    const u = hitungUntungRiil(salinContoh("geprek"), [
      { menuId: "hilang", kanalId: "wa", jumlah: 3 },
      { menuId: "geprek", kanalId: "hilang", jumlah: 3 },
      { menuId: "geprek", kanalId: "wa", jumlah: 0 },
    ]);
    expect(u).toMatchObject({ porsi: 0, untung: 0, perKanal: [], saran: [] });
  });
});

describe("simpan catatan harian", () => {
  it("satu catatan per tanggal: menyimpan ulang mengganti isinya, id tetap", () => {
    let d = simpanCatatanHari(salinContoh("geprek"), "2026-12-11", jualan);
    const id = catatanPada(d, "2026-12-11")!.id;
    d = simpanCatatanHari(d, "2026-12-11", [{ menuId: "es-teh", kanalId: "offline", jumlah: 4 }]);
    expect(d.catatan).toHaveLength(1);
    expect(d.catatan[0]).toEqual({ id, tanggal: "2026-12-11", items: [{ menuId: "es-teh", kanalId: "offline", jumlah: 4 }] });
  });

  it("jumlah 0 dibuang; kalau semua 0, catatan tanggal itu dihapus", () => {
    let d = simpanCatatanHari(salinContoh("geprek"), "2026-12-11", jualan);
    d = simpanCatatanHari(d, "2026-12-11", [{ menuId: "geprek", kanalId: "wa", jumlah: 0 }]);
    expect(d.catatan).toEqual([]);
  });

  it("riwayat terbaru dulu, dengan porsi dan untungnya", () => {
    let d = simpanCatatanHari(salinContoh("geprek"), "2026-12-09", [{ menuId: "geprek", kanalId: "offline", jumlah: 2 }]);
    d = simpanCatatanHari(d, "2026-12-11", jualan);
    expect(riwayatCatatan(d)).toEqual([
      { tanggal: "2026-12-11", porsi: 35, untung: 69_500 },
      { tanggal: "2026-12-09", porsi: 2, untung: 10_000 },
    ]);
  });
});

describe("tanggal", () => {
  it("hari ini memakai tanggal lokal, dan ditulis lengkap dalam bahasa Indonesia", () => {
    expect(hariIni(new Date(2026, 11, 1, 23, 30))).toBe("2026-12-01");
    expect(formatTanggal("2026-12-11")).toBe("Jumat, 11 Desember 2026");
  });
});

describe("periksa catatan", () => {
  const item = (jumlah: number) => [{ menuId: "geprek", kanalId: "wa", jumlah }];

  it("menerima hari ini dan sebelumnya, menolak tanggal yang belum lewat atau tidak ada", () => {
    expect(periksaCatatan("2026-12-15", item(5), "2026-12-15")).toBeNull();
    expect(periksaCatatan("2026-12-01", [], "2026-12-15")).toBeNull();
    expect(periksaCatatan("2026-12-16", item(5), "2026-12-15")).toMatch("belum lewat");
    for (const t of ["", "2026-02-30", "15-12-2026"]) {
      expect(periksaCatatan(t, item(5), "2026-12-15")).toMatch("Pilih tanggal");
    }
  });

  it("menolak jumlah porsi yang tidak wajar", () => {
    expect(periksaCatatan("2026-12-15", item(10_000), "2026-12-15")).toBeNull();
    expect(periksaCatatan("2026-12-15", item(10_001), "2026-12-15")).toMatch("10.000");
  });
});
