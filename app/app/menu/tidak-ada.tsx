import Link from "next/link";
import { Kartu, KerangkaHalaman, kelasTombol } from "@/components/ui";

/** Menu atau bahan yang dibuka sudah tidak ada (dihapus di tab lain, atau link lama). */
export function TidakAda({ apa }: { apa: string }) {
  return (
    <KerangkaHalaman judul={apa} kembaliKe="/app/menu">
      <Kartu judul={`${apa} ini tidak ada`} keterangan="Mungkin sudah dihapus dari tab atau perangkat lain.">
        <Link href="/app/menu" className={kelasTombol("kedua", "normal", true)}>
          Kembali ke menu dan bahan
        </Link>
      </Kartu>
    </KerangkaHalaman>
  );
}
