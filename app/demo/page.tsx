import Link from "next/link";
import { KerangkaHalaman, Kartu, kelasTombol } from "@/components/ui";

export const metadata = { title: "Demo" };

// Sementara: tujuan tombol "Coba demo" di landing. Diganti oleh F2 (contoh menu + mode demo).
// Demo hidup di /demo, bukan /app: tanpa login, data di localStorage, tidak lewat proxy.ts.
export default function HalamanDemo() {
  return (
    <KerangkaHalaman judul="Demo" kembaliKe="/">
      <Kartu judul="Demo sedang disiapkan" keterangan="Menu contoh geprek, kopi, dan seblak segera bisa dicoba di sini.">
        <Link href="/" className={kelasTombol("kedua", "normal", true)}>
          Kembali ke beranda
        </Link>
      </Kartu>
    </KerangkaHalaman>
  );
}
