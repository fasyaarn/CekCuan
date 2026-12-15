import { describe, expect, it } from "vitest";
import { cekKesehatanHarga, hargaSaran } from "../pricing";
import { KANAL_CONTOH } from "../demo/geprek";
import { periksaHarga, rencanaSimpanHarga } from "./form";

describe("harga per kanal", () => {
  it("kosong boleh, 0 / minus / desimal / kelebihan nol ditolak", () => {
    expect(periksaHarga({ a: 17_000, b: null })).toEqual({});
    const g = periksaHarga({ a: 0, b: -500, c: 1500.5, d: 170_000_000 });
    expect(Object.keys(g).sort()).toEqual(["a", "b", "c", "d"]);
  });

  it("kanal yang bukan milik usaha diabaikan; yang dikosongkan dihapus", () => {
    const r = rencanaSimpanHarga({ ojol: 21_000, wa: null, palsu: 5_000 }, ["ojol", "wa", "offline"]);
    expect(r.simpan).toEqual([{ kanalId: "ojol", harga: 21_000 }]);
    expect(r.hapus).toEqual(["wa"]);
  });

  it("geprek Rp17.000 di ojol: untung Rp100, kuning; harga saran Rp21.000 jadi hijau", () => {
    const ojol = KANAL_CONTOH[2];
    expect(cekKesehatanHarga(17_000, 12_000, ojol, 3_000)).toMatchObject({ untung: 100, status: "kuning" });
    const saran = hargaSaran(12_000, ojol, 3_000);
    expect(saran).toBe(21_000);
    expect(cekKesehatanHarga(saran, 12_000, ojol, 3_000).status).toBe("hijau");
  });
});
