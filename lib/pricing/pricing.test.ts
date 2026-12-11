import { describe, expect, it } from "vitest";
import type { Bahan, BiayaTetap, Kanal, Menu } from "../types";
import {
  batasDiskon,
  cekKesehatanHarga,
  hargaMinimal,
  hargaSaran,
  hitungBiayaTersembunyi,
  hitungHpp,
  hitungUntung,
  simulasiPromo,
  statusHarga,
} from "./index";

// ---------- Data contoh: ayam geprek (sama dengan dokumen rencana) ----------

const bahan: Bahan[] = [
  { id: "ayam", nama: "Ayam", satuan: "gram", hargaBeli: 35_000, isiBeli: 1000 },
  { id: "tepung", nama: "Tepung", satuan: "gram", hargaBeli: 12_000, isiBeli: 1000 },
  { id: "cabai", nama: "Cabai", satuan: "gram", hargaBeli: 40_000, isiBeli: 1000 },
  { id: "beras", nama: "Beras", satuan: "gram", hargaBeli: 12_000, isiBeli: 1000 },
];

const geprek: Menu = {
  id: "geprek",
  nama: "Ayam Geprek",
  resep: [
    { bahanId: "ayam", takaran: 200 }, //   Rp7.000
    { bahanId: "tepung", takaran: 50 }, //  Rp600
    { bahanId: "cabai", takaran: 30 }, //   Rp1.200
    { bahanId: "beras", takaran: 100 }, //  Rp1.200  → total Rp10.000
  ],
};

const biayaTersembunyi: BiayaTetap[] = [
  { id: "g", jenis: "gas", hargaTabung: 25_000, porsiPerTabung: 50 }, //                       Rp500
  { id: "t", jenis: "tenaga", jamPerHari: 4, upahPerJam: 25_000, porsiPerHari: 80 }, //        Rp1.250
  { id: "l", jenis: "listrik", biayaPerBulan: 120_000, porsiPerBulan: 2400 }, //               Rp50
  { id: "a", jenis: "alat", nama: "Wajan & kompor", hargaAlat: 600_000, umurBulan: 6, porsiPerBulan: 1000 }, // Rp100
  { id: "x", jenis: "lainnya", nama: "Air & sabun", biayaPerBulan: 240_000, porsiPerBulan: 2400 }, // Rp100
]; //                                                                                       total Rp2.000

const offline: Kanal = { id: "offline", nama: "Offline", komisiPersen: 0, biayaTetapPerTransaksi: 0, pajakPersen: 0, kemasan: 0 };
const wa: Kanal = { id: "wa", nama: "WA", komisiPersen: 0, biayaTetapPerTransaksi: 0, pajakPersen: 0, kemasan: 1500 };
const ojol: Kanal = { id: "ojol", nama: "Ojol (contoh 20%)", komisiPersen: 20, biayaTetapPerTransaksi: 0, pajakPersen: 0, kemasan: 1500 };

const HPP = 12_000;
const TARGET = 3_000;

// ---------------------------------- HPP ----------------------------------

describe("HPP", () => {
  it("geprek: modal bahan Rp10.000 + biaya tersembunyi Rp2.000 = HPP Rp12.000", () => {
    expect(hitungHpp(geprek, bahan, biayaTersembunyi)).toEqual({
      modalBahan: 10_000,
      tersembunyi: 2_000,
      hpp: 12_000,
    });
  });

  it("biaya pecahan dibulatkan ke atas (Rp1.593,75 → Rp1.594)", () => {
    const gas: BiayaTetap = { id: "g", jenis: "gas", hargaTabung: 63_750, porsiPerTabung: 40 };
    expect(hitungBiayaTersembunyi([gas])).toBe(1594);
  });

  it("menolak porsi 0 (tidak bisa dibagi nol)", () => {
    const gas: BiayaTetap = { id: "g", jenis: "gas", hargaTabung: 25_000, porsiPerTabung: 0 };
    expect(() => hitungBiayaTersembunyi([gas])).toThrow(RangeError);
  });

  it("menolak biaya negatif (harga gas minus tidak boleh mengurangi HPP)", () => {
    const gasMinus: BiayaTetap = { id: "g", jenis: "gas", hargaTabung: -25_000, porsiPerTabung: 50 };
    const upahMinus: BiayaTetap = { id: "t", jenis: "tenaga", jamPerHari: 4, upahPerJam: -1, porsiPerHari: 80 };
    expect(() => hitungBiayaTersembunyi([gasMinus])).toThrow(RangeError);
    expect(() => hitungBiayaTersembunyi([upahMinus])).toThrow(RangeError);
  });

  it("menolak bahan yang tidak ada di daftar", () => {
    const menuRusak: Menu = { id: "m", nama: "X", resep: [{ bahanId: "hilang", takaran: 1 }] };
    expect(() => hitungHpp(menuRusak, bahan, [])).toThrow();
  });
});

// ---------------------------- Harga minimal ----------------------------

describe("harga minimal per kanal", () => {
  it("offline: 12.000 + 3.000 = 15.000", () => {
    expect(hargaMinimal(HPP, offline, TARGET)).toBe(15_000);
  });

  it("WA: 12.000 + 1.500 + 3.000 = 16.500", () => {
    expect(hargaMinimal(HPP, wa, TARGET)).toBe(16_500);
  });

  it("ojol 20%: 16.500 ÷ 0,8 = 20.625 (bukan 20.626 karena error desimal)", () => {
    expect(hargaMinimal(HPP, ojol, TARGET)).toBe(20_625);
  });

  it("harga saran dibulatkan ke atas kelipatan Rp500: 20.625 → 21.000", () => {
    expect(hargaSaran(HPP, ojol, TARGET)).toBe(21_000);
    expect(hargaSaran(HPP, wa, TARGET)).toBe(16_500); // sudah pas, tidak naik
  });

  it("komisi 0% → harga minimal = total biaya", () => {
    expect(hargaMinimal(HPP, { ...ojol, komisiPersen: 0 }, TARGET)).toBe(16_500);
  });

  it("HPP 0 tetap dihitung (kemasan + target ÷ 0,8)", () => {
    expect(hargaMinimal(0, ojol, TARGET)).toBe(5_625);
  });

  it("biaya tetap per transaksi ikut dihitung (20% + Rp1.000)", () => {
    // (12.000 + 1.500 + 1.000 + 3.000) ÷ 0,8 = 21.875
    expect(hargaMinimal(HPP, { ...ojol, biayaTetapPerTransaksi: 1000 }, TARGET)).toBe(21_875);
  });

  it("menolak komisi 100%", () => {
    expect(() => hargaMinimal(HPP, { ...ojol, komisiPersen: 100 }, TARGET)).toThrow(RangeError);
  });

  it("menolak komisi + pajak yang totalnya 100%", () => {
    expect(() =>
      hargaMinimal(HPP, { ...ojol, komisiPersen: 90, pajakPersen: 10 }, TARGET),
    ).toThrow(RangeError);
  });

  it("menolak angka negatif", () => {
    expect(() => hargaMinimal(-1, ojol, TARGET)).toThrow(RangeError);
    expect(() => hargaMinimal(HPP, { ...ojol, komisiPersen: -5 }, TARGET)).toThrow(RangeError);
    expect(() => hargaMinimal(HPP, ojol, -100)).toThrow(RangeError);
  });

  it("menolak input bukan angka (NaN dari kolom kosong)", () => {
    expect(() => hargaMinimal(Number.NaN, ojol, TARGET)).toThrow(RangeError);
  });

  it("menolak rupiah berdesimal (harus diparse jadi bulat di form dulu)", () => {
    expect(() => hargaMinimal(12_000.5, ojol, TARGET)).toThrow(RangeError);
    expect(() => hargaMinimal(HPP, { ...ojol, kemasan: 1_500.25 }, TARGET)).toThrow(RangeError);
  });

  it("di harga minimal, untung selalu ≥ target (dicek untuk banyak kombinasi)", () => {
    for (const komisi of [0, 5, 11.5, 20, 33, 50, 99]) {
      for (const hpp of [0, 1, 7_777, 12_000, 49_999]) {
        const kanal = { ...ojol, komisiPersen: komisi, biayaTetapPerTransaksi: 1000 };
        const harga = hargaMinimal(hpp, kanal, TARGET);
        expect(hitungUntung(harga, hpp, kanal).untung).toBeGreaterThanOrEqual(TARGET);
      }
    }
  });
});

// ------------------------- Cek kesehatan harga -------------------------

describe("cek kesehatan harga (semua kanal dipasang Rp17.000)", () => {
  it("offline: untung Rp5.000 → hijau", () => {
    const hasil = cekKesehatanHarga(17_000, HPP, offline, TARGET);
    expect(hasil.untung).toBe(5_000);
    expect(hasil.status).toBe("hijau");
  });

  it("WA: untung Rp3.500 → hijau", () => {
    const hasil = cekKesehatanHarga(17_000, HPP, wa, TARGET);
    expect(hasil.untung).toBe(3_500);
    expect(hasil.status).toBe("hijau");
  });

  it("ojol 20%: diterima Rp13.600, untung cuma Rp100 → kuning", () => {
    const hasil = cekKesehatanHarga(17_000, HPP, ojol, TARGET);
    expect(hasil.diterima).toBe(13_600);
    expect(hasil.untung).toBe(100);
    expect(hasil.status).toBe("kuning");
  });

  it("ojol 20% + Rp1.000 per produk: rugi Rp900 → merah", () => {
    const hasil = cekKesehatanHarga(17_000, HPP, { ...ojol, biayaTetapPerTransaksi: 1000 }, TARGET);
    expect(hasil.untung).toBe(-900);
    expect(hasil.status).toBe("merah");
  });

  it("batas status: tepat target = hijau, tepat Rp0 = merah", () => {
    expect(statusHarga(3_000, 3_000)).toBe("hijau");
    expect(statusHarga(2_999, 3_000)).toBe("kuning");
    expect(statusHarga(1, 3_000)).toBe("kuning");
    expect(statusHarga(0, 3_000)).toBe("merah");
  });

  it("target untung 0: impas tetap merah, untung Rp1 sudah hijau", () => {
    expect(statusHarga(0, 0)).toBe("merah");
    expect(statusHarga(1, 0)).toBe("hijau");
  });
});

// ---------------------------- Simulator promo ----------------------------

describe("simulator promo", () => {
  it("Rp21.000 diskon 20% → bayar Rp16.800 → diterima Rp13.440 → rugi Rp60", () => {
    const hasil = simulasiPromo(21_000, 20, HPP, ojol, TARGET);
    expect(hasil.hargaSetelahDiskon).toBe(16_800);
    expect(hasil.diterima).toBe(13_440);
    expect(hasil.untung).toBe(-60);
    expect(hasil.status).toBe("merah");
  });

  it("menolak diskon lebih dari 100%", () => {
    expect(() => simulasiPromo(21_000, 120, HPP, ojol, TARGET)).toThrow(RangeError);
  });

  it("batas diskon Rp21.000: tidak rugi sampai 19%, tetap capai target sampai 1%", () => {
    expect(batasDiskon(21_000, HPP, ojol, TARGET)).toEqual({ tidakRugi: 19, capaiTarget: 1 });
    expect(simulasiPromo(21_000, 19, HPP, ojol, TARGET).untung).toBe(108);
  });

  it("batas diskon kosong kalau tanpa diskon pun sudah rugi", () => {
    expect(batasDiskon(15_000, HPP, ojol, TARGET)).toEqual({ tidakRugi: null, capaiTarget: null });
  });
});
