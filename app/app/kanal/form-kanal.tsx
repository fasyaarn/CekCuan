"use client";

import { useState, useTransition, type ReactNode } from "react";
import { IkonTambah, InputAngka, InputTeks, Kartu, KerangkaHalaman, Kisi, Rupiah, Tombol } from "@/components/ui";
import {
  MAKS_KANAL,
  kanalKosong,
  keKanal,
  periksaProfil,
  type Galat,
  type IsianKanal,
  type IsianProfil,
} from "@/lib/kanal/form";
import { formatAngka } from "@/lib/format";
import { hitungUntung } from "@/lib/pricing";
import { simpanKanal, type HasilSimpanKanal } from "./aksi";

/** Harga contoh untuk pratinjau potongan tiap kanal. */
const HARGA_CONTOH = 20_000;

const sudahTersimpan = (k: IsianKanal) => !k.id.startsWith("baru-");

/** Fokus ke kolom merah pertama, supaya user tahu harus memperbaiki apa. */
function fokusGalatPertama() {
  requestAnimationFrame(() => {
    document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  });
}

export function FormKanal({ awal, masihContoh }: { awal: IsianProfil; masihContoh: boolean }) {
  const [isian, setIsian] = useState(awal);
  /** Kanal tersimpan yang ditandai hapus. Baru benar-benar dihapus saat Simpan. */
  const [dihapus, setDihapus] = useState<Set<string>>(new Set());
  const [galat, setGalat] = useState<Galat>({});
  const [hasil, setHasil] = useState<HasilSimpanKanal>();
  const [sedangSimpan, mulaiSimpan] = useTransition();

  const aktif = isian.kanal.filter((k) => !dihapus.has(k.id));
  /** Galat kolom kanal pakai indeks di daftar yang dikirim (tanpa yang dihapus). */
  const indeksKirim = new Map(aktif.map((k, i) => [k.id, i]));

  function hapusGalat(key: string) {
    if (!galat[key]) return;
    const sisa = { ...galat };
    delete sisa[key];
    setGalat(sisa);
  }

  function ubahKanal(id: string, kolom: keyof Omit<IsianKanal, "id">, nilai: string | number | null) {
    setIsian((p) => ({ ...p, kanal: p.kanal.map((k) => (k.id === id ? { ...k, [kolom]: nilai } : k)) }));
    const i = indeksKirim.get(id);
    if (i !== undefined) hapusGalat(`kanal.${i}.${kolom}`);
  }

  function hapus(k: IsianKanal) {
    setGalat({});
    if (sudahTersimpan(k)) setDihapus((s) => new Set(s).add(k.id));
    else setIsian((p) => ({ ...p, kanal: p.kanal.filter((x) => x.id !== k.id) }));
  }

  function batalHapus(id: string) {
    setGalat({});
    setDihapus((s) => {
      const baru = new Set(s);
      baru.delete(id);
      return baru;
    });
  }

  function simpan() {
    const kirim: IsianProfil = { ...isian, kanal: aktif };
    const g = periksaProfil(kirim);
    setHasil(undefined);
    if (Object.keys(g).length > 0) {
      setGalat(g);
      fokusGalatPertama();
      return;
    }
    mulaiSimpan(async () => {
      const h = await simpanKanal(kirim);
      if (!h) return; // berhasil: server mengarahkan ke beranda
      setHasil(h);
      if (h.galatKolom) {
        setGalat(h.galatKolom);
        fokusGalatPertama();
      }
    });
  }

  return (
    <KerangkaHalaman
      judul="Kanal jualan"
      keterangan="Potongan di tiap tempat kamu jualan. Dipakai untuk menghitung harga per kanal."
      kembaliKe="/app/usaha"
      lebar
      aksiBawah={
        <Tombol penuh onClick={simpan} disabled={sedangSimpan}>
          {sedangSimpan ? "Menyimpan..." : "Simpan kanal"}
        </Tombol>
      }
    >
      {masihContoh && (
        <p className="rounded-kartu bg-nila-muda px-4 py-3 text-base">
          Ini angka contoh. Ganti dengan potongan yang benar-benar kamu kena, karena tarif tiap platform berbeda dan bisa
          berubah.
        </p>
      )}

      <Kartu className="md:max-w-md">
        <InputAngka
          label="Mau untung berapa per porsi?"
          nilai={isian.targetUntung}
          onUbah={(n) => {
            setIsian((p) => ({ ...p, targetUntung: n }));
            hapusGalat("targetUntung");
          }}
          petunjuk="Harga saran nanti dihitung supaya untungmu segini di setiap kanal."
          galat={galat.targetUntung}
        />
      </Kartu>

      <Kisi>
        {isian.kanal.map((k) =>
          dihapus.has(k.id) ? (
            <Kartu
              key={k.id}
              judul={<span className="text-tinta-redup line-through">{k.nama || "Kanal"}</span>}
              keterangan="Dihapus saat kamu menyimpan. Harga dan catatan jualan di kanal ini ikut terhapus."
              aksi={
                <Tombol varian="hantu" ukuran="kecil" onClick={() => batalHapus(k.id)}>
                  Batal hapus
                </Tombol>
              }
            />
          ) : (
            <KartuKanal
              key={k.id}
              kanal={k}
              indeks={indeksKirim.get(k.id)!}
              galat={galat}
              bisaDihapus={aktif.length > 1}
              onUbah={(kolom, nilai) => ubahKanal(k.id, kolom, nilai)}
              onHapus={() => hapus(k)}
            />
          ),
        )}
      </Kisi>

      {galat.kanal && (
        <p role="alert" className="text-sm font-medium text-merah">
          {galat.kanal}
        </p>
      )}

      <Tombol
        varian="kedua"
        penuh
        className="md:w-auto md:self-start"
        disabled={aktif.length >= MAKS_KANAL}
        onClick={() => setIsian((p) => ({ ...p, kanal: [...p.kanal, kanalKosong()] }))}
      >
        <IkonTambah ukuran={20} />
        Tambah kanal
      </Tombol>

      {hasil?.galat && (
        <p role="alert" className="text-sm font-medium text-merah">
          {hasil.galat}
        </p>
      )}
    </KerangkaHalaman>
  );
}

function KartuKanal({
  kanal: k,
  indeks: i,
  galat,
  bisaDihapus,
  onUbah,
  onHapus,
}: {
  kanal: IsianKanal;
  indeks: number;
  galat: Galat;
  bisaDihapus: boolean;
  onUbah: (kolom: keyof Omit<IsianKanal, "id">, nilai: string | number | null) => void;
  onHapus: () => void;
}) {
  const g = (kolom: string) => galat[`kanal.${i}.${kolom}`];

  return (
    <Kartu
      judul={k.nama.trim() || "Kanal baru"}
      aksi={
        bisaDihapus && (
          <Tombol varian="hantu" ukuran="kecil" onClick={onHapus}>
            Hapus
          </Tombol>
        )
      }
    >
      <div className="flex flex-col gap-4">
        <InputTeks
          label="Nama kanal"
          placeholder="Ojol"
          maxLength={50}
          value={k.nama}
          onChange={(e) => onUbah("nama", e.target.value)}
          galat={g("nama")}
        />
        <InputAngka
          label="Komisi platform"
          jenis="persen"
          nilai={k.komisiPersen}
          onUbah={(n) => onUbah("komisiPersen", n)}
          petunjuk="Persen yang diambil aplikasi dari harga jual, mis. ojol 20%. Jual langsung dan WA: 0."
          galat={g("komisiPersen")}
        />
        <InputAngka
          label="Pajak atau biaya layanan (persen)"
          jenis="persen"
          nilai={k.pajakPersen}
          onUbah={(n) => onUbah("pajakPersen", n)}
          petunjuk="Potongan persen lain dari harga jual, di luar komisi. Kebanyakan 0."
          galat={g("pajakPersen")}
        />
        <InputAngka
          label="Potongan per pesanan (rupiah)"
          nilai={k.biayaTetapPerTransaksi}
          onUbah={(n) => onUbah("biayaTetapPerTransaksi", n)}
          petunjuk="Potongan rupiah tiap ada pesanan, berapa pun harganya, mis. Rp1.000. Kebanyakan 0."
          galat={g("biayaTetapPerTransaksi")}
        />
        <InputAngka
          label="Kemasan per porsi"
          nilai={k.kemasan}
          onUbah={(n) => onUbah("kemasan", n)}
          petunjuk="Box, sendok, plastik yang kamu beli sendiri. Tulis 0 kalau tanpa kemasan."
          galat={g("kemasan")}
        />
        <Pratinjau kanal={k} />
      </div>
    </Kartu>
  );
}

/** Contoh sisa uang dari harga Rp20.000 di kanal ini. Hitungan lewat lib/pricing. */
function Pratinjau({ kanal }: { kanal: IsianKanal }) {
  if (kanal.komisiPersen === null || kanal.pajakPersen === null) return null;
  if (kanal.biayaTetapPerTransaksi === null || kanal.kemasan === null) return null;
  let r;
  try {
    // HPP 0: yang dihitung hanya potongan kanal dan kemasan.
    r = hitungUntung(HARGA_CONTOH, 0, keKanal(kanal));
  } catch {
    return null; // angka belum masuk akal, pesan galat yang menjelaskan
  }
  // Baris yang Rp0 tidak ditampilkan supaya rinciannya pendek.
  const potongan = [
    { label: `Komisi ${formatAngka(kanal.komisiPersen)}%`, nilai: r.komisi },
    { label: `Pajak/layanan ${formatAngka(kanal.pajakPersen)}%`, nilai: r.pajak },
    { label: "Potongan per pesanan", nilai: r.biayaTetap },
    { label: "Kemasan", nilai: r.kemasan },
  ].filter((p) => p.nilai > 0);

  return (
    <div className="rounded-kartu bg-nila-muda px-4 py-3" aria-live="polite">
      <p className="text-sm font-semibold text-tinta-redup">Contoh hitungan per porsi</p>
      <dl className="mt-2 flex flex-col gap-1 text-base">
        <BarisRincian label="Harga jual">
          <Rupiah nilai={HARGA_CONTOH} />
        </BarisRincian>
        {potongan.map((p) => (
          <BarisRincian key={p.label} label={p.label}>
            <Rupiah nilai={-p.nilai} />
          </BarisRincian>
        ))}
        <div className="mt-1 border-t border-garis-tegas pt-2">
          <BarisRincian label="Sisa untuk modal dan untung">
            <Rupiah nilai={r.untung} ukuran="sedang" />
          </BarisRincian>
        </div>
      </dl>
      {r.untung <= 0 && (
        <p className="mt-2 text-sm font-medium text-merah">
          Potongannya habis melebihi harga jual. Cek lagi angkanya: potongan per pesanan biasanya hanya ratusan sampai
          beberapa ribu rupiah.
        </p>
      )}
    </div>
  );
}

function BarisRincian({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <dt className="min-w-0">{label}</dt>
      <dd className="shrink-0">{children}</dd>
    </div>
  );
}
