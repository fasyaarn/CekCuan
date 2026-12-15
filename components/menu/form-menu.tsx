"use client";

import { useState, useTransition } from "react";
import { IkonSilang, InputAngka, InputTeks, Kartu, DuaKolom, KerangkaHalaman, Rupiah, Tombol } from "@/components/ui";
import { adaGalat, idBaru, periksaMenu, type GalatMenu, type IsianMenu } from "@/lib/demo/ubah";
import { hitungBiayaTersembunyi, hitungModalBahan } from "@/lib/pricing";
import type { Bahan, BiayaTetap, Menu } from "@/lib/types";
import { GalatSimpan, KonfirmasiHapus, Pilihan, fokusGalatPertama } from "./bagian";
import { singkatanSatuan } from "./satuan";
import { FormBahan } from "./form-bahan";

/** Hasil simpan/hapus: teks galat kalau gagal, kosong kalau berhasil (pemanggil yang pindah layar). */
export type HasilUbah = Promise<string | void>;

/** Modal satu baris resep lewat lib/pricing; null kalau takarannya belum diisi. */
function biayaBaris(bahanId: string, takaran: number | null, daftarBahan: Bahan[]): number | null {
  if (takaran === null || takaran <= 0) return null;
  return hitungModalBahan({ id: "baris", nama: "", resep: [{ bahanId, takaran }] }, daftarBahan);
}

/**
 * Layar tambah/ubah menu (F3). Dipakai mode demo (localStorage) dan /app/menu (Supabase):
 * cara menyimpan diberikan lewat simpanMenu, simpanBahan, dan hapusMenu.
 */
export function FormMenu({
  daftarBahan,
  daftarMenu,
  biayaTetap,
  awal,
  kembaliKe,
  simpanMenu,
  simpanBahan,
  hapusMenu,
}: {
  daftarBahan: Bahan[];
  /** Semua menu usaha, untuk mencegah nama kembar. */
  daftarMenu: Menu[];
  biayaTetap: BiayaTetap[];
  /** Kosongkan untuk menu baru. */
  awal?: Menu;
  kembaliKe: string;
  simpanMenu: (menu: Menu) => HasilUbah;
  simpanBahan: (bahan: Bahan) => HasilUbah;
  hapusMenu: (id: string) => HasilUbah;
}) {
  const [isian, setIsian] = useState<IsianMenu>(() => ({
    nama: awal?.nama ?? "",
    resep: awal?.resep.map((r) => ({ ...r })) ?? [],
  }));
  const [galat, setGalat] = useState<GalatMenu>({ takaran: {} });
  const [sudahKirim, setSudahKirim] = useState(false);
  const [bahanBaru, setBahanBaru] = useState(false);
  const [galatSimpan, setGalatSimpan] = useState<string | null>(null);
  const [sibuk, mulai] = useTransition();
  // Bahan yang baru dibuat dari form ini, sampai daftar dari luar ikut diperbarui.
  const [bahanTambahan, setBahanTambahan] = useState<Bahan[]>([]);
  const semuaBahan = [...daftarBahan, ...bahanTambahan.filter((b) => !daftarBahan.some((x) => x.id === b.id))];
  const dataMenu = { menu: daftarMenu };

  function ubah(baru: IsianMenu) {
    setIsian(baru);
    if (sudahKirim) setGalat(periksaMenu(baru, dataMenu, awal?.id));
  }

  function ubahTakaran(bahanId: string, takaran: number | null) {
    ubah({ ...isian, resep: isian.resep.map((r) => (r.bahanId === bahanId ? { ...r, takaran } : r)) });
  }

  function tambahKeResep(bahanId: string) {
    if (!bahanId || isian.resep.some((r) => r.bahanId === bahanId)) return;
    ubah({ ...isian, resep: [...isian.resep, { bahanId, takaran: null }] });
  }

  function buangDariResep(bahanId: string) {
    ubah({ ...isian, resep: isian.resep.filter((r) => r.bahanId !== bahanId) });
  }

  function simpanBahanBaru(bahan: Bahan) {
    // Bahan langsung masuk daftar bahan, lalu ditambahkan ke resep yang sedang diubah.
    mulai(async () => {
      const g = await simpanBahan(bahan);
      if (g) return setGalatSimpan(g);
      setGalatSimpan(null);
      setBahanTambahan((t) => [...t, bahan]);
      setBahanBaru(false);
      setIsian((i) => ({ ...i, resep: [...i.resep, { bahanId: bahan.id, takaran: null }] }));
    });
  }

  function simpan() {
    const g = periksaMenu(isian, dataMenu, awal?.id);
    setGalat(g);
    setSudahKirim(true);
    if (adaGalat(g)) return fokusGalatPertama();
    const menu: Menu = {
      id: awal?.id ?? idBaru(),
      nama: isian.nama.trim(),
      resep: isian.resep.map((r) => ({ bahanId: r.bahanId, takaran: r.takaran! })),
      ...(awal?.hargaTerpasang ? { hargaTerpasang: awal.hargaTerpasang } : {}),
    };
    mulai(async () => {
      const gagal = await simpanMenu(menu);
      setGalatSimpan(gagal || null);
    });
  }

  function hapus() {
    if (!awal) return;
    mulai(async () => {
      const gagal = await hapusMenu(awal.id);
      setGalatSimpan(gagal || null);
    });
  }

  // Ringkasan modal, dihitung ulang tiap kali takaran berubah.
  const barisValid = isian.resep.filter((r) => r.takaran !== null && r.takaran > 0);
  const modalBahan =
    barisValid.length > 0
      ? hitungModalBahan(
          { id: "draf", nama: "", resep: barisValid.map((r) => ({ bahanId: r.bahanId, takaran: r.takaran! })) },
          semuaBahan,
        )
      : 0;
  let biayaLain: number | null = null;
  try {
    biayaLain = biayaTetap.length > 0 ? hitungBiayaTersembunyi(biayaTetap) : null;
  } catch {
    biayaLain = null;
  }
  const bahanTersisa = semuaBahan
    .filter((b) => !isian.resep.some((r) => r.bahanId === b.id))
    .sort((a, b) => a.nama.localeCompare(b.nama, "id"));

  return (
    <KerangkaHalaman
      judul={awal ? "Ubah menu" : "Menu baru"}
      kembaliKe={kembaliKe}
      lebar
      aksiBawah={
        <Tombol penuh onClick={simpan} disabled={sibuk}>
          {sibuk ? "Menyimpan..." : "Simpan menu"}
        </Tombol>
      }
    >
      <DuaKolom
        menempel
        kiri={
          <>
            <InputTeks
              label="Nama menu"
              value={isian.nama}
              onChange={(e) => ubah({ ...isian, nama: e.target.value })}
              maxLength={100}
              autoComplete="off"
              galat={galat.nama}
            />

            <Kartu judul="Bahan untuk satu porsi" keterangan="Tulis takaran yang dipakai untuk satu porsi saja.">
              <div className="flex flex-col gap-4">
                {isian.resep.length === 0 && (
                  <p
                    data-galat={galat.resep ? "" : undefined}
                    className={galat.resep ? "text-base font-medium text-merah" : "text-base text-tinta-redup"}
                  >
                    {galat.resep ??
                      (semuaBahan.length === 0
                        ? "Belum ada bahan belanja. Tambahkan bahan pertamamu di bawah."
                        : "Belum ada bahan. Pilih bahan di bawah.")}
                  </p>
                )}

                {isian.resep.map((r) => {
                  const bahan = semuaBahan.find((b) => b.id === r.bahanId);
                  if (!bahan) return null;
                  const biaya = biayaBaris(r.bahanId, r.takaran, semuaBahan);
                  return (
                    <div key={r.bahanId} className="flex items-start gap-2">
                      <div className="min-w-0 flex-1">
                        <InputAngka
                          label={bahan.nama}
                          jenis="bulat"
                          nilai={r.takaran}
                          onUbah={(n) => ubahTakaran(r.bahanId, n)}
                          akhiran={singkatanSatuan[bahan.satuan]}
                          galat={galat.takaran[r.bahanId]}
                          petunjuk={
                            biaya !== null ? (
                              <>
                                Modal <Rupiah nilai={biaya} /> per porsi
                              </>
                            ) : undefined
                          }
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => buangDariResep(r.bahanId)}
                        aria-label={`Keluarkan ${bahan.nama} dari resep`}
                        className="mt-7 inline-flex size-12 shrink-0 items-center justify-center rounded-kontrol text-tinta-redup hover:bg-merah-muda hover:text-merah"
                      >
                        <IkonSilang ukuran={20} />
                      </button>
                    </div>
                  );
                })}

                {bahanTersisa.length > 0 && (
                  <Pilihan label="Tambah bahan" value="" onChange={(e) => tambahKeResep(e.target.value)}>
                    <option value="" disabled>
                      Pilih dari bahan belanja
                    </option>
                    {bahanTersisa.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.nama}
                      </option>
                    ))}
                  </Pilihan>
                )}

                {bahanBaru ? (
                  <div className="rounded-kontrol border border-garis bg-kertas p-4">
                    <p className="mb-3 font-bold">Bahan baru</p>
                    <FormBahan
                      daftarBahan={semuaBahan}
                      tombolSimpan="Simpan dan tambahkan"
                      varianSimpan="kedua"
                      sibuk={sibuk}
                      onSimpan={simpanBahanBaru}
                      onBatal={() => setBahanBaru(false)}
                    />
                  </div>
                ) : (
                  <Tombol varian="kedua" penuh onClick={() => setBahanBaru(true)}>
                    Bahan belum ada di daftar
                  </Tombol>
                )}
              </div>
            </Kartu>
          </>
        }
        kanan={
          <>
            <Kartu judul="Modal per porsi">
              <dl className="flex flex-col gap-2 text-base">
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-tinta-redup">Bahan</dt>
                  <dd>
                    <Rupiah nilai={modalBahan} />
                  </dd>
                </div>
                {biayaLain !== null ? (
                  <>
                    <div className="flex items-baseline justify-between gap-3">
                      <dt className="text-tinta-redup">Biaya lain (gas, tenaga, alat)</dt>
                      <dd>
                        <Rupiah nilai={biayaLain} />
                      </dd>
                    </div>
                    <div className="mt-1 flex items-baseline justify-between gap-3 border-t border-garis pt-2.5 font-semibold">
                      <dt>Total</dt>
                      <dd>
                        <Rupiah nilai={modalBahan + biayaLain} ukuran="sedang" />
                      </dd>
                    </div>
                  </>
                ) : (
                  <p className="text-sm text-tinta-redup">Biaya lain (gas, tenaga, alat) belum dihitung.</p>
                )}
              </dl>
            </Kartu>

            <GalatSimpan pesan={galatSimpan} />

            {awal && (
              <div className="mt-2 border-t border-garis pt-5">
                <KonfirmasiHapus
                  pertanyaan={`Hapus ${awal.nama}? Harga dan catatan jualan menu ini ikut hilang.`}
                  labelTombol="Hapus menu"
                  labelYakin="Hapus menu"
                  sibuk={sibuk}
                  onHapus={hapus}
                />
              </div>
            )}
          </>
        }
      />
    </KerangkaHalaman>
  );
}
