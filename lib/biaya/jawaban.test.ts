import { describe, expect, it } from "vitest";
import { hitungBiayaTersembunyi } from "../pricing";
import {
  JAWABAN_CONTOH,
  JAWABAN_KOSONG,
  dariBaris,
  dariBiayaTetap,
  keBiayaTetap,
  keRincian,
  periksaLangkah,
  periksaSemua,
  type Jawaban,
} from "./jawaban";

describe("wizard biaya tersembunyi", () => {
  it("contoh warung geprek: total Rp2.000 per porsi", () => {
    expect(periksaSemua(JAWABAN_CONTOH)).toEqual({});
    expect(hitungBiayaTersembunyi(keBiayaTetap(JAWABAN_CONTOH))).toBe(2_000);
  });

  it("langkah jualan wajib diisi, dan porsi sebulan tidak boleh kurang dari sehari", () => {
    expect(Object.keys(periksaLangkah("jualan", JAWABAN_KOSONG))).toEqual(["porsiPerHari", "porsiPerBulan"]);
    const terbalik: Jawaban = { ...JAWABAN_KOSONG, porsiPerHari: 100, porsiPerBulan: 30 };
    expect(periksaLangkah("jualan", terbalik).porsiPerBulan).toMatch(/lebih sedikit/);
  });

  it("gas yang setengah diisi diminta dilengkapi; yang kosong dianggap tidak dipakai", () => {
    const setengah: Jawaban = { ...JAWABAN_CONTOH, gas: { hargaTabung: 25_000, porsiPerTabung: null } };
    expect(periksaLangkah("gas", setengah)).toHaveProperty("gas.porsiPerTabung");
    expect(periksaSemua(setengah)).toHaveProperty("gas.porsiPerTabung");

    const tanpaGas: Jawaban = { ...JAWABAN_CONTOH, gas: { hargaTabung: null, porsiPerTabung: null } };
    expect(periksaSemua(tanpaGas)).toEqual({});
    expect(keBiayaTetap(tanpaGas).some((b) => b.jenis === "gas")).toBe(false);
  });

  it("menolak angka 0, negatif, dan desimal", () => {
    const nol: Jawaban = { ...JAWABAN_CONTOH, gas: { hargaTabung: 25_000, porsiPerTabung: 0 } };
    const minus: Jawaban = { ...JAWABAN_CONTOH, listrik: { biayaPerBulan: -5 } };
    const desimal: Jawaban = { ...JAWABAN_CONTOH, tenaga: { jamPerHari: 4, upahPerJam: 2500.5 } };
    expect(periksaSemua(nol)).toHaveProperty("gas.porsiPerTabung");
    expect(periksaSemua(minus)).toHaveProperty("listrik.biayaPerBulan");
    expect(periksaSemua(desimal)).toHaveProperty("tenaga.upahPerJam");
  });

  it("jam kerja lebih dari 24 ditolak", () => {
    const j: Jawaban = { ...JAWABAN_CONTOH, tenaga: { jamPerHari: 30, upahPerJam: 10_000 } };
    expect(periksaLangkah("tenaga", j)["tenaga.jamPerHari"]).toMatch(/24 jam/);
  });

  it("baris alat kosong diabaikan, baris tanpa nama ditolak", () => {
    const kosong: Jawaban = { ...JAWABAN_CONTOH, alat: [{ nama: "", hargaAlat: null, umurBulan: null }] };
    expect(periksaLangkah("alat", kosong)).toEqual({});
    const tanpaNama: Jawaban = { ...JAWABAN_CONTOH, alat: [{ nama: " ", hargaAlat: 100_000, umurBulan: 12 }] };
    expect(periksaLangkah("alat", tanpaNama)).toHaveProperty("alat.0.nama");
  });

  it("data tersimpan bisa dibuka lagi dengan isi yang sama", () => {
    const daftar = keBiayaTetap(JAWABAN_CONTOH);
    expect(dariBiayaTetap(daftar)).toEqual(JAWABAN_CONTOH);

    const baris = daftar.map((b) => ({ id: b.id, jenis: b.jenis, rincian: keRincian(b) }));
    expect(dariBaris(baris)).toEqual(daftar);
  });

  it("baris database yang rusak dilewati", () => {
    const rusak = [
      { id: "1", jenis: "gas", rincian: { hargaTabung: "mahal" } },
      { id: "2", jenis: "terbang", rincian: {} },
      { id: "3", jenis: "listrik", rincian: null },
    ];
    expect(dariBaris(rusak)).toEqual([]);
  });
});
