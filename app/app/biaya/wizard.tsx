"use client";

import { useState, useTransition, type ReactNode } from "react";
import {
  DuaKolom,
  IkonTambah,
  InputAngka,
  InputTeks,
  Kartu,
  KerangkaHalaman,
  Rupiah,
  Tombol,
} from "@/components/ui";
import {
  ALAT_KOSONG,
  JAWABAN_CONTOH,
  LAINNYA_KOSONG,
  LANGKAH,
  keBiayaTetap,
  labelBiaya,
  periksaLangkah,
  type Galat,
  type Jawaban,
  type Langkah,
} from "@/lib/biaya/jawaban";
import { hitungBiayaTersembunyi } from "@/lib/pricing";
import type { BiayaTetap } from "@/lib/types";
import { simpanBiaya, type HasilSimpan } from "./aksi";

const JUDUL: Record<Langkah, { judul: string; keterangan: string }> = {
  jualan: { judul: "Jualan kamu", keterangan: "Biaya bulanan nanti dibagi rata ke jumlah porsi ini." },
  gas: { judul: "Gas", keterangan: "Gas yang habis untuk masak." },
  listrik: { judul: "Listrik", keterangan: "Hanya bagian yang dipakai usaha: kulkas, blender, lampu warung." },
  tenaga: { judul: "Tenaga kamu", keterangan: "Waktu kamu juga modal. Kalau tidak dihitung, kamu kerja gratis." },
  alat: { judul: "Alat", keterangan: "Wajan, kompor, etalase: lama-lama rusak dan harus beli lagi." },
  lainnya: { judul: "Biaya lain", keterangan: "Sewa tempat, air, iuran kebersihan, pulsa, dan sejenisnya." },
  ringkasan: { judul: "Biaya tersembunyi", keterangan: "Cek lagi sebelum disimpan." },
};

/** Total per porsi lewat lib/pricing. Angka yang belum masuk akal dianggap belum ada. */
function totalPerPorsi(daftar: BiayaTetap[]): number | null {
  if (daftar.length === 0) return null;
  try {
    return hitungBiayaTersembunyi(daftar);
  } catch {
    return null;
  }
}

/** Langkah tempat sebuah kolom galat berada, mis. "alat.0.nama" → "alat". */
function langkahDari(key: string): Langkah {
  const depan = key.split(".")[0];
  return (LANGKAH as readonly string[]).includes(depan) ? (depan as Langkah) : "jualan";
}

export function WizardBiaya({ awal, sudahPernahIsi }: { awal: Jawaban; sudahPernahIsi: boolean }) {
  const [j, setJ] = useState(awal);
  const [indeks, setIndeks] = useState(0);
  const [galat, setGalat] = useState<Galat>({});
  const [hasil, setHasil] = useState<HasilSimpan>();
  const [sedangSimpan, mulaiSimpan] = useTransition();

  const langkah = LANGKAH[indeks];
  const terakhir = indeks === LANGKAH.length - 1;
  const semua = keBiayaTetap(j);

  /** Ubah jawaban dan hapus pesan galat kolom yang sedang diperbaiki. */
  function ubah(key: string, fn: (j: Jawaban) => Jawaban) {
    setJ(fn);
    if (galat[key]) {
      const sisa = { ...galat };
      delete sisa[key];
      setGalat(sisa);
    }
  }

  function pindah(ke: number) {
    setIndeks(ke);
    setGalat({});
    window.scrollTo({ top: 0 });
  }

  function lanjut() {
    const g = periksaLangkah(langkah, j);
    if (Object.keys(g).length > 0) {
      setGalat(g);
      return;
    }
    pindah(indeks + 1);
  }

  /** Lewati = kosongkan isian langkah ini, lalu lanjut. */
  function lewati() {
    setJ((j) => {
      switch (langkah) {
        case "gas":
          return { ...j, gas: { hargaTabung: null, porsiPerTabung: null } };
        case "listrik":
          return { ...j, listrik: { biayaPerBulan: null } };
        case "tenaga":
          return { ...j, tenaga: { jamPerHari: null, upahPerJam: null } };
        case "alat":
          return { ...j, alat: [ALAT_KOSONG] };
        case "lainnya":
          return { ...j, lainnya: [LAINNYA_KOSONG] };
        default:
          return j;
      }
    });
    pindah(indeks + 1);
  }

  function simpan() {
    setHasil(undefined);
    mulaiSimpan(async () => {
      const h = await simpanBiaya(j);
      if (!h) return; // berhasil: server mengarahkan ke beranda
      setHasil(h);
      const kolom = h.galatKolom ? Object.keys(h.galatKolom) : [];
      if (kolom.length > 0) {
        setIndeks(LANGKAH.indexOf(langkahDari(kolom[0])));
        setGalat(h.galatKolom!);
      }
    });
  }

  const tombolLewati: Partial<Record<Langkah, string>> = {
    gas: "Tidak pakai gas",
    listrik: "Tidak ada",
    tenaga: "Lewati",
    alat: "Tidak ada alat",
    lainnya: "Tidak ada",
  };

  const isi = (
    <>
      <Kemajuan ke={indeks + 1} dari={LANGKAH.length} />

      {langkah === "jualan" && (
        <>
          <InputAngka
            label="Sehari biasanya laku berapa porsi?"
            jenis="bulat"
            akhiran="porsi"
            nilai={j.porsiPerHari}
            onUbah={(n) => ubah("porsiPerHari", (j) => ({ ...j, porsiPerHari: n }))}
            galat={galat.porsiPerHari}
          />
          <InputAngka
            label="Sebulan kira-kira berapa porsi?"
            jenis="bulat"
            akhiran="porsi"
            nilai={j.porsiPerBulan}
            onUbah={(n) => ubah("porsiPerBulan", (j) => ({ ...j, porsiPerBulan: n }))}
            petunjuk="Mis. 80 porsi sehari, buka 30 hari = 2.400 porsi."
            galat={galat.porsiPerBulan}
          />
          {!sudahPernahIsi && (
            <Tombol varian="hantu" penuh onClick={() => setJ(JAWABAN_CONTOH)}>
              Isi dengan contoh warung geprek
            </Tombol>
          )}
        </>
      )}

      {langkah === "gas" && (
        <>
          <InputAngka
            label="Satu tabung gas harganya berapa?"
            nilai={j.gas.hargaTabung}
            onUbah={(n) => ubah("gas.hargaTabung", (j) => ({ ...j, gas: { ...j.gas, hargaTabung: n } }))}
            galat={galat["gas.hargaTabung"]}
          />
          <InputAngka
            label="Satu tabung habis untuk berapa porsi?"
            jenis="bulat"
            akhiran="porsi"
            nilai={j.gas.porsiPerTabung}
            onUbah={(n) => ubah("gas.porsiPerTabung", (j) => ({ ...j, gas: { ...j.gas, porsiPerTabung: n } }))}
            galat={galat["gas.porsiPerTabung"]}
          />
          <Pratinjau label="Gas" nilai={totalPerPorsi(semua.filter((b) => b.jenis === "gas"))} />
        </>
      )}

      {langkah === "listrik" && (
        <>
          <InputAngka
            label="Sebulan, listrik untuk usaha kira-kira berapa?"
            nilai={j.listrik.biayaPerBulan}
            onUbah={(n) => ubah("listrik.biayaPerBulan", (j) => ({ ...j, listrik: { biayaPerBulan: n } }))}
            petunjuk="Kalau tagihannya jadi satu dengan rumah, kira-kira saja, mis. separuhnya."
            galat={galat["listrik.biayaPerBulan"]}
          />
          <Pratinjau label="Listrik" nilai={totalPerPorsi(semua.filter((b) => b.jenis === "listrik"))} />
        </>
      )}

      {langkah === "tenaga" && (
        <>
          <InputAngka
            label="Sehari kamu kerja berapa jam?"
            jenis="bulat"
            akhiran="jam"
            nilai={j.tenaga.jamPerHari}
            onUbah={(n) => ubah("tenaga.jamPerHari", (j) => ({ ...j, tenaga: { ...j.tenaga, jamPerHari: n } }))}
            petunjuk="Hitung juga waktu belanja, menyiapkan bahan, dan beres-beres."
            galat={galat["tenaga.jamPerHari"]}
          />
          <InputAngka
            label="Waktu kamu mau dihargai berapa per jam?"
            nilai={j.tenaga.upahPerJam}
            onUbah={(n) => ubah("tenaga.upahPerJam", (j) => ({ ...j, tenaga: { ...j.tenaga, upahPerJam: n } }))}
            petunjuk="Patokan: upah harian pekerja di daerahmu dibagi 8 jam."
            galat={galat["tenaga.upahPerJam"]}
          />
          <Pratinjau label="Tenaga kamu" nilai={totalPerPorsi(semua.filter((b) => b.jenis === "tenaga"))} />
        </>
      )}

      {langkah === "alat" && (
        <>
          {j.alat.map((a, i) => (
            <Kartu
              key={i}
              judul={`Alat ${i + 1}`}
              aksi={
                j.alat.length > 1 && (
                  <Tombol
                    varian="hantu"
                    ukuran="kecil"
                    onClick={() => setJ((j) => ({ ...j, alat: j.alat.filter((_, k) => k !== i) }))}
                  >
                    Hapus
                  </Tombol>
                )
              }
            >
              <div className="flex flex-col gap-4">
                <InputTeks
                  label="Nama alat"
                  placeholder="Wajan"
                  value={a.nama}
                  onChange={(e) => {
                    const nama = e.target.value;
                    ubah(`alat.${i}.nama`, (j) => ({ ...j, alat: ganti(j.alat, i, { nama }) }));
                  }}
                  galat={galat[`alat.${i}.nama`]}
                />
                <InputAngka
                  label="Dibeli berapa?"
                  nilai={a.hargaAlat}
                  onUbah={(n) => ubah(`alat.${i}.hargaAlat`, (j) => ({ ...j, alat: ganti(j.alat, i, { hargaAlat: n }) }))}
                  galat={galat[`alat.${i}.hargaAlat`]}
                />
                <InputAngka
                  label="Awet berapa bulan?"
                  jenis="bulat"
                  akhiran="bulan"
                  nilai={a.umurBulan}
                  onUbah={(n) => ubah(`alat.${i}.umurBulan`, (j) => ({ ...j, alat: ganti(j.alat, i, { umurBulan: n }) }))}
                  galat={galat[`alat.${i}.umurBulan`]}
                />
              </div>
            </Kartu>
          ))}
          <Tombol varian="kedua" penuh onClick={() => setJ((j) => ({ ...j, alat: [...j.alat, ALAT_KOSONG] }))}>
            <IkonTambah ukuran={20} />
            Tambah alat
          </Tombol>
          <Pratinjau label="Semua alat" nilai={totalPerPorsi(semua.filter((b) => b.jenis === "alat"))} />
        </>
      )}

      {langkah === "lainnya" && (
        <>
          {j.lainnya.map((l, i) => (
            <Kartu
              key={i}
              judul={`Biaya ${i + 1}`}
              aksi={
                j.lainnya.length > 1 && (
                  <Tombol
                    varian="hantu"
                    ukuran="kecil"
                    onClick={() => setJ((j) => ({ ...j, lainnya: j.lainnya.filter((_, k) => k !== i) }))}
                  >
                    Hapus
                  </Tombol>
                )
              }
            >
              <div className="flex flex-col gap-4">
                <InputTeks
                  label="Nama biaya"
                  placeholder="Sewa tempat"
                  value={l.nama}
                  onChange={(e) => {
                    const nama = e.target.value;
                    ubah(`lainnya.${i}.nama`, (j) => ({ ...j, lainnya: ganti(j.lainnya, i, { nama }) }));
                  }}
                  galat={galat[`lainnya.${i}.nama`]}
                />
                <InputAngka
                  label="Sebulan berapa?"
                  nilai={l.biayaPerBulan}
                  onUbah={(n) =>
                    ubah(`lainnya.${i}.biayaPerBulan`, (j) => ({ ...j, lainnya: ganti(j.lainnya, i, { biayaPerBulan: n }) }))
                  }
                  galat={galat[`lainnya.${i}.biayaPerBulan`]}
                />
              </div>
            </Kartu>
          ))}
          <Tombol varian="kedua" penuh onClick={() => setJ((j) => ({ ...j, lainnya: [...j.lainnya, LAINNYA_KOSONG] }))}>
            <IkonTambah ukuran={20} />
            Tambah biaya
          </Tombol>
          <Pratinjau label="Biaya lain" nilai={totalPerPorsi(semua.filter((b) => b.jenis === "lainnya"))} />
        </>
      )}

      {langkah === "ringkasan" && <Ringkasan daftar={semua} />}

      {tombolLewati[langkah] && (
        <Tombol varian="hantu" penuh onClick={lewati}>
          {tombolLewati[langkah]}
        </Tombol>
      )}

      {hasil?.galat && (
        <p role="alert" className="text-sm font-medium text-merah">
          {hasil.galat}
        </p>
      )}
    </>
  );

  return (
    <KerangkaHalaman
      judul={JUDUL[langkah].judul}
      keterangan={JUDUL[langkah].keterangan}
      kembaliKe="/app/usaha"
      lebar={!terakhir}
      aksiBawah={
        <div className="flex gap-3">
          {indeks > 0 && (
            <Tombol varian="kedua" onClick={() => pindah(indeks - 1)} disabled={sedangSimpan}>
              Kembali
            </Tombol>
          )}
          {terakhir ? (
            <Tombol penuh onClick={simpan} disabled={sedangSimpan}>
              {sedangSimpan ? "Menyimpan..." : "Simpan biaya"}
            </Tombol>
          ) : (
            <Tombol penuh onClick={lanjut}>
              Lanjut
            </Tombol>
          )}
        </div>
      }
    >
      {terakhir ? isi : <DuaKolom menempel kiri={isi} kanan={<SejauhIni daftar={semua} />} />}
    </KerangkaHalaman>
  );
}

function ganti<T>(daftar: T[], i: number, ubahan: Partial<T>): T[] {
  return daftar.map((x, k) => (k === i ? { ...x, ...ubahan } : x));
}

function Kemajuan({ ke, dari }: { ke: number; dari: number }) {
  return (
    <div className="flex flex-col gap-1.5">
      <p className="text-sm font-medium text-tinta-redup tabular-nums">
        Langkah {ke} dari {dari}
      </p>
      <div
        className="h-1.5 overflow-hidden rounded-full bg-nila-muda"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={dari}
        aria-valuenow={ke}
        aria-label="Kemajuan isian"
      >
        <div className="h-full rounded-full bg-nila transition-[width]" style={{ width: `${(ke / dari) * 100}%` }} />
      </div>
    </div>
  );
}

/** Hasil langkah ini dalam rupiah per porsi, muncul begitu isiannya lengkap. */
function Pratinjau({ label, nilai }: { label: string; nilai: number | null }) {
  if (nilai === null) return null;
  return (
    <div className="flex items-baseline justify-between gap-3 rounded-kartu bg-nila-muda px-4 py-3" aria-live="polite">
      <span className="text-base">{label} per porsi</span>
      <Rupiah nilai={nilai} ukuran="sedang" />
    </div>
  );
}

/** Total berjalan di samping pertanyaan. Di HP disembunyikan: tiap langkah sudah punya pratinjau sendiri. */
function SejauhIni({ daftar }: { daftar: BiayaTetap[] }) {
  const terhitung = daftar.filter((b) => totalPerPorsi([b]) !== null);
  const total = totalPerPorsi(terhitung);
  return (
    <Kartu judul="Biaya per porsi sejauh ini" className="hidden lg:block">
      {total === null ? (
        <p className="text-base text-tinta-redup">Isi jumlah porsi dan satu biaya, totalnya muncul di sini.</p>
      ) : (
        <>
          <Rupiah nilai={total} ukuran="besar" />
          <ul className="mt-4 flex flex-col divide-y divide-garis border-t border-garis">
            {terhitung.map((b) => (
              <Baris key={b.id} label={labelBiaya(b)}>
                <Rupiah nilai={totalPerPorsi([b]) ?? 0} />
              </Baris>
            ))}
          </ul>
        </>
      )}
    </Kartu>
  );
}

function Ringkasan({ daftar }: { daftar: BiayaTetap[] }) {
  const total = totalPerPorsi(daftar);
  if (total === null) {
    return (
      <Kartu
        judul="Belum ada biaya yang diisi"
        keterangan="Kembali dan isi minimal satu biaya. Kalau memang tidak ada, simpan saja; HPP kamu hanya dari modal bahan."
      />
    );
  }
  return (
    <Kartu>
      <p className="text-base text-tinta-redup">Biaya tersembunyi per porsi</p>
      <Rupiah nilai={total} ukuran="besar" />
      <ul className="mt-4 flex flex-col divide-y divide-garis border-t border-garis">
        {daftar.map((b) => (
          <Baris key={b.id} label={labelBiaya(b)}>
            <Rupiah nilai={totalPerPorsi([b]) ?? 0} />
          </Baris>
        ))}
      </ul>
      <p className="mt-4 text-base">
        Angka ini ditambahkan ke modal bahan setiap menu, jadi harga yang disarankan sudah menutup semuanya.
      </p>
    </Kartu>
  );
}

function Baris({ label, children }: { label: string; children: ReactNode }) {
  return (
    <li className="flex items-baseline justify-between gap-3 py-2.5">
      <span className="min-w-0 text-base">{label}</span>
      {children}
    </li>
  );
}
