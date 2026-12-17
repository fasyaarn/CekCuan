/**
 * Contoh usaha untuk mode demo (F2): geprek, kopi, seblak.
 * Begitu dipilih, datanya disalin ke localStorage dan jadi milik pengunjung.
 *
 * Semua usaha fiktif. Nama kanal sengaja generik (aturan lomba: tanpa unsur promosi).
 * Angka geprek sama dengan landing page, dokumen rencana, dan test lib/pricing.
 */
import type { Bahan, BiayaTetap, CatatanJualan, Kanal, Menu, Usaha } from "../types";
import { HARGA_RATA_GEPREK, TARGET_UNTUNG_GEPREK } from "./geprek";

/** Semua data satu usaha di mode demo. Bentuknya sama dengan tabel Supabase, supaya mudah dipindah ke akun. */
export interface DataDemo {
  /** Naikkan kalau bentuk data berubah; data versi lama dianggap kosong. */
  versi: 1;
  /** Contoh asal data ini. */
  contohId: IdContoh;
  usaha: Usaha;
  bahan: Bahan[];
  menu: Menu[];
  biayaTetap: BiayaTetap[];
  kanal: Kanal[];
  catatan: CatatanJualan[];
}

export type IdContoh = "geprek" | "kopi" | "seblak";

export interface ContohUsaha {
  id: IdContoh;
  /** Nama pendek untuk pilihan, mis. "Ayam geprek". */
  label: string;
  /** Satu kalimat: menu apa saja yang ikut. */
  keterangan: string;
  data: DataDemo;
}

/** Harga yang sama di semua kanal: kebiasaan yang mau ditunjukkan bahayanya. */
function hargaRata(kanal: Kanal[], harga: number): Record<string, number> {
  return Object.fromEntries(kanal.map((k) => [k.id, harga]));
}

// ---------------------------------- Geprek ----------------------------------

const kanalGeprek: Kanal[] = [
  { id: "offline", nama: "Jual langsung", komisiPersen: 0, pajakPersen: 0, biayaTetapPerTransaksi: 0, kemasan: 0 },
  { id: "wa", nama: "Pesan lewat WA", komisiPersen: 0, pajakPersen: 0, biayaTetapPerTransaksi: 0, kemasan: 1_500 },
  { id: "ojol", nama: "Ojol, komisi 20%", komisiPersen: 20, pajakPersen: 0, biayaTetapPerTransaksi: 0, kemasan: 1_500 },
];

const geprek: DataDemo = {
  versi: 1,
  contohId: "geprek",
  usaha: {
    nama: "Geprek Dapur Ibu",
    slug: "geprek-dapur-ibu",
    nomorWa: "6281200000001",
    targetUntungPerPorsi: TARGET_UNTUNG_GEPREK,
  },
  bahan: [
    { id: "ayam", nama: "Ayam", satuan: "gram", hargaBeli: 35_000, isiBeli: 1000 },
    { id: "tepung", nama: "Tepung bumbu", satuan: "gram", hargaBeli: 12_000, isiBeli: 1000 },
    { id: "cabai", nama: "Cabai rawit", satuan: "gram", hargaBeli: 40_000, isiBeli: 1000 },
    { id: "beras", nama: "Beras", satuan: "gram", hargaBeli: 12_000, isiBeli: 1000 },
    { id: "keju", nama: "Keju parut", satuan: "gram", hargaBeli: 20_000, isiBeli: 170 },
    { id: "teh", nama: "Teh tubruk", satuan: "gram", hargaBeli: 15_000, isiBeli: 100 },
    { id: "gula", nama: "Gula pasir", satuan: "gram", hargaBeli: 16_000, isiBeli: 1000 },
    { id: "es", nama: "Es batu", satuan: "gram", hargaBeli: 4_000, isiBeli: 1000 },
    { id: "gelas", nama: "Gelas plastik", satuan: "pcs", hargaBeli: 25_000, isiBeli: 50 },
  ],
  menu: [
    {
      id: "geprek",
      nama: "Ayam geprek",
      resep: [
        { bahanId: "ayam", takaran: 200 },
        { bahanId: "tepung", takaran: 50 },
        { bahanId: "cabai", takaran: 30 },
        { bahanId: "beras", takaran: 100 },
      ],
      hargaTerpasang: hargaRata(kanalGeprek, HARGA_RATA_GEPREK),
    },
    {
      id: "geprek-keju",
      nama: "Ayam geprek keju",
      resep: [
        { bahanId: "ayam", takaran: 200 },
        { bahanId: "tepung", takaran: 50 },
        { bahanId: "cabai", takaran: 30 },
        { bahanId: "beras", takaran: 100 },
        { bahanId: "keju", takaran: 20 },
      ],
      hargaTerpasang: hargaRata(kanalGeprek, 20_000),
    },
    {
      id: "es-teh",
      nama: "Es teh manis",
      resep: [
        { bahanId: "teh", takaran: 5 },
        { bahanId: "gula", takaran: 20 },
        { bahanId: "es", takaran: 150 },
        { bahanId: "gelas", takaran: 1 },
      ],
      hargaTerpasang: hargaRata(kanalGeprek, 5_000),
    },
  ],
  // Total Rp2.000 per porsi, sama dengan test lib/pricing.
  biayaTetap: [
    { id: "gas", jenis: "gas", hargaTabung: 25_000, porsiPerTabung: 50 },
    { id: "tenaga", jenis: "tenaga", jamPerHari: 4, upahPerJam: 25_000, porsiPerHari: 80 },
    { id: "listrik", jenis: "listrik", biayaPerBulan: 120_000, porsiPerBulan: 2400 },
    { id: "wajan", jenis: "alat", nama: "Wajan dan kompor", hargaAlat: 600_000, umurBulan: 6, porsiPerBulan: 1000 },
    { id: "air", jenis: "lainnya", nama: "Air dan sabun cuci", biayaPerBulan: 240_000, porsiPerBulan: 2400 },
  ],
  kanal: kanalGeprek,
  catatan: [],
};

// ----------------------------------- Kopi -----------------------------------

const kanalKopi: Kanal[] = [
  { id: "offline", nama: "Jual langsung", komisiPersen: 0, pajakPersen: 0, biayaTetapPerTransaksi: 0, kemasan: 0 },
  { id: "wa", nama: "Pesan lewat WA", komisiPersen: 0, pajakPersen: 0, biayaTetapPerTransaksi: 0, kemasan: 1_000 },
  {
    id: "ojol",
    nama: "Ojol, komisi 20% + Rp1.000",
    komisiPersen: 20,
    pajakPersen: 0,
    biayaTetapPerTransaksi: 1_000,
    kemasan: 1_000,
  },
];

const kopi: DataDemo = {
  versi: 1,
  contohId: "kopi",
  usaha: {
    nama: "Kopi Teras",
    slug: "kopi-teras",
    nomorWa: "6281200000002",
    targetUntungPerPorsi: 4_000,
  },
  bahan: [
    { id: "kopi", nama: "Kopi bubuk", satuan: "gram", hargaBeli: 60_000, isiBeli: 250 },
    { id: "susu", nama: "Susu UHT", satuan: "ml", hargaBeli: 18_000, isiBeli: 1000 },
    { id: "aren", nama: "Gula aren cair", satuan: "ml", hargaBeli: 25_000, isiBeli: 500 },
    { id: "teh", nama: "Teh tubruk", satuan: "gram", hargaBeli: 15_000, isiBeli: 100 },
    { id: "es", nama: "Es batu", satuan: "gram", hargaBeli: 4_000, isiBeli: 1000 },
    { id: "gelas", nama: "Gelas plastik", satuan: "pcs", hargaBeli: 25_000, isiBeli: 50 },
  ],
  menu: [
    {
      id: "kopi-susu-aren",
      nama: "Es kopi susu aren",
      resep: [
        { bahanId: "kopi", takaran: 18 },
        { bahanId: "susu", takaran: 120 },
        { bahanId: "aren", takaran: 25 },
        { bahanId: "es", takaran: 100 },
        { bahanId: "gelas", takaran: 1 },
      ],
      hargaTerpasang: hargaRata(kanalKopi, 18_000),
    },
    {
      id: "kopi-hitam",
      nama: "Es kopi hitam",
      resep: [
        { bahanId: "kopi", takaran: 18 },
        { bahanId: "aren", takaran: 15 },
        { bahanId: "es", takaran: 150 },
        { bahanId: "gelas", takaran: 1 },
      ],
      hargaTerpasang: hargaRata(kanalKopi, 12_000),
    },
    {
      id: "teh-susu",
      nama: "Es teh susu",
      resep: [
        { bahanId: "teh", takaran: 5 },
        { bahanId: "susu", takaran: 100 },
        { bahanId: "aren", takaran: 20 },
        { bahanId: "es", takaran: 150 },
        { bahanId: "gelas", takaran: 1 },
      ],
      hargaTerpasang: hargaRata(kanalKopi, 8_000),
    },
  ],
  biayaTetap: [
    { id: "tenaga", jenis: "tenaga", jamPerHari: 5, upahPerJam: 20_000, porsiPerHari: 60 },
    { id: "listrik", jenis: "listrik", biayaPerBulan: 300_000, porsiPerBulan: 1500 },
    { id: "grinder", jenis: "alat", nama: "Grinder kopi", hargaAlat: 1_500_000, umurBulan: 24, porsiPerBulan: 1500 },
    { id: "galon", jenis: "lainnya", nama: "Air galon", biayaPerBulan: 150_000, porsiPerBulan: 1500 },
  ],
  kanal: kanalKopi,
  catatan: [],
};

// ---------------------------------- Seblak ----------------------------------

const kanalSeblak: Kanal[] = [
  { id: "offline", nama: "Jual langsung", komisiPersen: 0, pajakPersen: 0, biayaTetapPerTransaksi: 0, kemasan: 0 },
  { id: "wa", nama: "Pesan lewat WA", komisiPersen: 0, pajakPersen: 0, biayaTetapPerTransaksi: 0, kemasan: 2_000 },
  { id: "ojol", nama: "Ojol, komisi 20%", komisiPersen: 20, pajakPersen: 0, biayaTetapPerTransaksi: 0, kemasan: 2_000 },
];

const seblak: DataDemo = {
  versi: 1,
  contohId: "seblak",
  usaha: {
    nama: "Seblak Teh Neng",
    slug: "seblak-teh-neng",
    nomorWa: "6281200000003",
    targetUntungPerPorsi: 3_000,
  },
  bahan: [
    { id: "kerupuk", nama: "Kerupuk mentah", satuan: "gram", hargaBeli: 30_000, isiBeli: 1000 },
    { id: "makaroni", nama: "Makaroni", satuan: "gram", hargaBeli: 25_000, isiBeli: 1000 },
    { id: "bumbu", nama: "Bumbu kencur halus", satuan: "gram", hargaBeli: 35_000, isiBeli: 500 },
    { id: "cabai", nama: "Cabai rawit", satuan: "gram", hargaBeli: 40_000, isiBeli: 1000 },
    { id: "telur", nama: "Telur", satuan: "pcs", hargaBeli: 60_000, isiBeli: 30 },
    { id: "bakso", nama: "Bakso", satuan: "pcs", hargaBeli: 50_000, isiBeli: 50 },
    { id: "sawi", nama: "Sawi", satuan: "gram", hargaBeli: 12_000, isiBeli: 1000 },
  ],
  menu: [
    {
      id: "seblak-original",
      nama: "Seblak kerupuk",
      resep: [
        { bahanId: "kerupuk", takaran: 70 },
        { bahanId: "bumbu", takaran: 20 },
        { bahanId: "cabai", takaran: 15 },
        { bahanId: "telur", takaran: 1 },
        { bahanId: "sawi", takaran: 30 },
      ],
      hargaTerpasang: hargaRata(kanalSeblak, 13_000),
    },
    {
      id: "seblak-komplit",
      nama: "Seblak komplit",
      resep: [
        { bahanId: "kerupuk", takaran: 60 },
        { bahanId: "makaroni", takaran: 30 },
        { bahanId: "bumbu", takaran: 25 },
        { bahanId: "cabai", takaran: 20 },
        { bahanId: "telur", takaran: 1 },
        { bahanId: "bakso", takaran: 3 },
        { bahanId: "sawi", takaran: 30 },
      ],
      hargaTerpasang: hargaRata(kanalSeblak, 20_000),
    },
  ],
  biayaTetap: [
    { id: "gas", jenis: "gas", hargaTabung: 25_000, porsiPerTabung: 40 },
    { id: "tenaga", jenis: "tenaga", jamPerHari: 4, upahPerJam: 20_000, porsiPerHari: 50 },
    { id: "listrik", jenis: "listrik", biayaPerBulan: 60_000, porsiPerBulan: 1200 },
    { id: "panci", jenis: "alat", nama: "Panci dan kompor", hargaAlat: 450_000, umurBulan: 12, porsiPerBulan: 1200 },
  ],
  kanal: kanalSeblak,
  catatan: [],
};

export const DAFTAR_CONTOH: ContohUsaha[] = [
  { id: "geprek", label: "Ayam geprek", keterangan: "Geprek, geprek keju, dan es teh", data: geprek },
  { id: "kopi", label: "Kedai kopi", keterangan: "Kopi susu aren, kopi hitam, dan teh susu", data: kopi },
  { id: "seblak", label: "Seblak", keterangan: "Seblak kerupuk dan seblak komplit", data: seblak },
];

/** Salinan baru data contoh, supaya perubahan pengunjung tidak mengubah aslinya. */
export function salinContoh(id: IdContoh): DataDemo {
  const contoh = DAFTAR_CONTOH.find((c) => c.id === id);
  if (!contoh) throw new Error(`Contoh "${id}" tidak ada`);
  return structuredClone(contoh.data);
}

/** Porsi per hari di tiap kanal (urutan daftar kanal) untuk tiap urutan menu. */
const PORSI_CONTOH = [
  [12, 6, 18],
  [5, 3, 8],
  [10, 4, 6],
];
/**
 * Ramai-sepinya 89 hari sebelum hari ini, dalam persen, supaya grafik "Per bulan" (3 × 30 hari) terisi.
 * Tiap baris mingguan berakhir di hari yang sama dengan hari ini.
 */
const MINGGU_LAMA = [65, 75, 55, 90, 105, 95, 70];
const RAMAI_CONTOH = [
  ...Array.from({ length: 62 }, (_, i) => MINGGU_LAMA[(i + 1) % 7]),
  ...[70, 80, 60, 95, 110, 100, 75],
  ...[75, 85, 65, 100, 115, 110, 80],
  ...[70, 90, 70, 105, 120, 115, 85],
  ...[80, 95, 70, 110, 130, 120],
];

/**
 * Contoh yang siap dipakai di demo: ditambah catatan jualan tiga bulan terakhir, supaya rekapan
 * beranda langsung berisi. Hari ini sengaja kosong, untuk dicoba pengunjung.
 */
export function mulaiContoh(id: IdContoh, hariIni: string): DataDemo {
  const data = salinContoh(id);
  data.catatan = RAMAI_CONTOH.map((persen, i): CatatanJualan => {
    const tanggal = new Date(`${hariIni}T00:00:00Z`);
    tanggal.setUTCDate(tanggal.getUTCDate() - (RAMAI_CONTOH.length - i));
    return {
      id: `contoh-${i + 1}`,
      tanggal: tanggal.toISOString().slice(0, 10),
      items: data.menu.flatMap((m, mi) =>
        data.kanal.map((k, ki) => ({
          menuId: m.id,
          kanalId: k.id,
          jumlah: Math.max(1, Math.round(((PORSI_CONTOH[mi]?.[ki] ?? 4) * persen) / 100)),
        })),
      ),
    };
  }).reverse();
  return data;
}
