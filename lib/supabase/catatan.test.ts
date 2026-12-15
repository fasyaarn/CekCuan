import { describe, expect, it } from "vitest";
import { dariBarisCatatan } from "./catatan";

describe("baris catatan Supabase ke tipe aplikasi", () => {
  it("jumlah 0 dibuang, dan catatan yang isinya habis dianggap tidak ada", () => {
    expect(
      dariBarisCatatan([
        {
          id: "c2",
          tanggal: "2026-12-15",
          item_jualan: [
            { menu_id: "m1", kanal_id: "k1", jumlah: 10 },
            { menu_id: "m1", kanal_id: "k2", jumlah: 0 },
          ],
        },
        { id: "c1", tanggal: "2026-12-14", item_jualan: [{ menu_id: "m1", kanal_id: "k1", jumlah: 0 }] },
        { id: "c0", tanggal: "2026-12-13", item_jualan: [] },
      ]),
    ).toEqual([{ id: "c2", tanggal: "2026-12-15", items: [{ menuId: "m1", kanalId: "k1", jumlah: 10 }] }]);
  });
});
