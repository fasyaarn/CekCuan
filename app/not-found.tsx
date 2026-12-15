import Link from "next/link";
import { KerangkaHalaman, kelasTombol } from "@/components/ui";

export const metadata = { title: "Halaman tidak ada" };

export default function TidakDitemukan() {
  return (
    <KerangkaHalaman
      judul="Halaman ini tidak ada"
      keterangan="Alamatnya mungkin salah ketik, atau halamannya sudah dipindah."
    >
      <div className="flex flex-col gap-3 sm:flex-row">
        <Link href="/" className={kelasTombol("utama")}>
          Ke halaman depan
        </Link>
        <Link href="/app" className={kelasTombol("kedua")}>
          Buka beranda akun
        </Link>
      </div>
    </KerangkaHalaman>
  );
}
