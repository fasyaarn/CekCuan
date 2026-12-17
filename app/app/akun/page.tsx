import Link from "next/link";
import { Suspense } from "react";
import {
  DuaKolom,
  IkonKeluar,
  IkonKunci,
  IkonPengguna,
  Kartu,
  KerangkaHalaman,
  Memuat,
  Tombol,
  kelasTombol,
} from "@/components/ui";
import { buatClientServer } from "@/lib/supabase/server";
import { wajibMasuk } from "@/lib/supabase/sesi";
import { keluar } from "../aksi";
import { FormPassword } from "./form-password";

export const metadata = { title: "Akun" };

// Kerangka halaman langsung tampil. Bagian yang membaca sesi login (cookie)
// ada di dalam <Suspense>, sesuai aturan Cache Components di next.config.ts.
export default function HalamanAkun() {
  return (
    <KerangkaHalaman judul="Akun" keterangan="Data akun, password, dan keluar." kembaliKe="/app" lebar>
      <Suspense fallback={<Memuat teks="Memuat akun kamu" kartu={2} baris={2} />}>
        <IsiAkun />
      </Suspense>
    </KerangkaHalaman>
  );
}

async function IsiAkun() {
  const user = await wajibMasuk();
  const supabase = await buatClientServer();
  const { data: usaha } = await supabase.from("usaha").select("nama, slug").maybeSingle();

  return (
    <DuaKolom
      kiri={
        <>
          <Kartu ikon={IkonPengguna} judul="Akun kamu">
            <dl className="-mx-4 divide-y-2 divide-dashed divide-garis sm:-mx-6">
              <Baris label="Email">
                <span className="break-all">{user.email ?? "-"}</span>
              </Baris>
              {usaha && (
                <>
                  <Baris
                    label="Nama usaha"
                    aksi={
                      <Link href="/app/etalase" className={kelasTombol("hantu", "kecil")}>
                        Ubah
                      </Link>
                    }
                  >
                    {usaha.nama}
                  </Baris>
                  <Baris
                    label="Alamat etalase"
                    aksi={
                      <Link href={`/toko/${usaha.slug}`} target="_blank" className={kelasTombol("hantu", "kecil")}>
                        Buka
                      </Link>
                    }
                  >
                    <span className="break-all">/toko/{usaha.slug}</span>
                  </Baris>
                </>
              )}
            </dl>
          </Kartu>
          <Kartu ikon={IkonKeluar} judul="Keluar" keterangan="Data kamu tetap tersimpan. Masuk lagi kapan saja dengan email dan password.">
            <form action={keluar}>
              <Tombol type="submit" varian="kedua" penuh>
                <IkonKeluar ukuran={20} />
                Keluar dari akun
              </Tombol>
            </form>
          </Kartu>
        </>
      }
      kanan={
        <Kartu ikon={IkonKunci} judul="Ganti password">
          <FormPassword />
        </Kartu>
      }
    />
  );
}

function Baris({ label, aksi, children }: { label: string; aksi?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 px-4 py-3 first:pt-0 last:pb-0 sm:px-6">
      <div className="min-w-0">
        <dt className="text-sm text-tinta-redup">{label}</dt>
        <dd className="font-semibold">{children}</dd>
      </div>
      {aksi}
    </div>
  );
}
