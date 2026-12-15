/**
 * Isian harga terpasang satu menu (F6). Dipakai di browser dan di server.
 * key = id kanal, null = harga di kanal itu dikosongkan (belum dijual di sana).
 */
export type IsianHarga = Record<string, number | null>;

export type HasilSimpanHarga = { galat: string; galatKolom?: Record<string, string> } | { berhasil: true };

/** Batas atas supaya salah ketik (mis. kelebihan nol) tidak tersimpan. */
export const HARGA_MAKS = 10_000_000;

/** key = id kanal, isi = pesan galat. Objek kosong = boleh disimpan. */
export function periksaHarga(isian: IsianHarga): Record<string, string> {
  const g: Record<string, string> = {};
  for (const [kanalId, harga] of Object.entries(isian)) {
    if (harga === null) continue;
    if (!Number.isFinite(harga) || harga <= 0) g[kanalId] = "Harga harus lebih dari Rp0. Kosongkan kalau tidak dijual di sini.";
    else if (!Number.isInteger(harga)) g[kanalId] = "Tulis rupiah bulat tanpa koma.";
    else if (harga > HARGA_MAKS) g[kanalId] = "Harganya terlalu besar. Cek lagi jumlah nolnya.";
  }
  return g;
}

/** Bagi isian jadi yang disimpan dan yang dihapus, hanya untuk kanal milik usaha ini. */
export function rencanaSimpanHarga(isian: IsianHarga, idKanalSah: string[]) {
  const sah = new Set(idKanalSah);
  const simpan: { kanalId: string; harga: number }[] = [];
  const hapus: string[] = [];
  for (const [kanalId, harga] of Object.entries(isian)) {
    if (!sah.has(kanalId)) continue;
    if (harga === null) hapus.push(kanalId);
    else simpan.push({ kanalId, harga });
  }
  return { simpan, hapus };
}
