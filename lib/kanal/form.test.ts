import { describe, expect, it } from "vitest";
import {
  dariBarisKanal,
  kanalKosong,
  keBarisKanal,
  keKanal,
  periksaProfil,
  profilContoh,
  rencanaSimpan,
  type IsianProfil,
} from "./form";

const contoh = profilContoh(3_000);
const denganKanal = (ubahan: Partial<IsianProfil["kanal"][number]>): IsianProfil => ({
  ...contoh,
  kanal: [{ ...contoh.kanal[2], ...ubahan }],
});

describe("profil kanal", () => {
  it("contoh tiga kanal lolos pemeriksaan", () => {
    expect(contoh.kanal.map((k) => k.nama)).toEqual(["Jual langsung", "Pesan lewat WA", "Ojol, komisi 20%"]);
    expect(periksaProfil(contoh)).toEqual({});
  });

  it("kolom kosong diminta diisi dengan arahan 'tulis 0'", () => {
    const g = periksaProfil(denganKanal({ komisiPersen: null, kemasan: null }));
    expect(g["kanal.0.komisiPersen"]).toBe("Isi komisi. Tulis 0 kalau tidak ada.");
    expect(g["kanal.0.kemasan"]).toMatch(/Tulis 0/);
    expect(periksaProfil({ ...contoh, targetUntung: null })).toHaveProperty("targetUntung");
  });

  it("komisi + pajak 100% atau lebih ditolak, 99,99% masih boleh", () => {
    expect(periksaProfil(denganKanal({ komisiPersen: 80, pajakPersen: 20 }))).toHaveProperty("kanal.0.komisiPersen");
    expect(periksaProfil(denganKanal({ komisiPersen: 100 }))).toHaveProperty("kanal.0.komisiPersen");
    expect(periksaProfil(denganKanal({ komisiPersen: 89.99, pajakPersen: 10 }))).toEqual({});
  });

  it("menolak angka minus dan rupiah berdesimal", () => {
    expect(periksaProfil(denganKanal({ pajakPersen: -1 }))).toHaveProperty("kanal.0.pajakPersen");
    expect(periksaProfil(denganKanal({ biayaTetapPerTransaksi: 500.5 }))).toHaveProperty(
      "kanal.0.biayaTetapPerTransaksi",
    );
  });

  it("nama wajib, maksimal 50 huruf, dan tidak boleh kembar", () => {
    expect(periksaProfil(denganKanal({ nama: "  " }))).toHaveProperty("kanal.0.nama");
    expect(periksaProfil(denganKanal({ nama: "x".repeat(51) }))).toHaveProperty("kanal.0.nama");
    const kembar: IsianProfil = { ...contoh, kanal: [...contoh.kanal, { ...kanalKosong(), nama: "ojol, KOMISI 20%" }] };
    expect(periksaProfil(kembar)).toHaveProperty("kanal.3.nama");
  });

  it("minimal satu kanal", () => {
    expect(periksaProfil({ ...contoh, kanal: [] })).toHaveProperty("kanal");
  });

  it("rencana simpan: kanal lama diubah, kanal baru ditambah, yang hilang dihapus", () => {
    const kanal = [
      keKanal({ ...contoh.kanal[0], id: "uuid-1" }),
      keKanal({ ...contoh.kanal[1], id: "baru-abc" }),
      keKanal({ ...contoh.kanal[2], id: "uuid-orang-lain" }), // id palsu dari browser
    ];
    const r = rencanaSimpan(kanal, ["uuid-1", "uuid-2"]);
    expect(r.ubah.map((k) => k.id)).toEqual(["uuid-1"]);
    expect(r.tambah.map((k) => k.id)).toEqual(["baru-abc", "uuid-orang-lain"]);
    expect(r.hapus).toEqual(["uuid-2"]);
  });

  it("baris database bolak-balik tanpa berubah, termasuk persen berdesimal", () => {
    const k = keKanal({ ...contoh.kanal[2], id: "uuid-1", komisiPersen: 12.5 });
    expect(dariBarisKanal({ id: "uuid-1", ...keBarisKanal(k) })).toEqual(k);
  });
});
