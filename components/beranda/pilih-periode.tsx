import { Dropdown } from "@/components/ui";
import { PERIODE, type Periode } from "@/lib/demo/catatan";

const OPSI = (Object.keys(PERIODE) as Periode[]).map((id) => ({ id, label: PERIODE[id].pilihan }));

/** Rentang rekapan, ditaruh di kepala kartu grafik. */
export function PilihPeriode({ nilai, ubah }: { nilai: Periode; ubah: (p: Periode) => void }) {
  return <Dropdown label="Rentang rekapan" opsi={OPSI} nilai={nilai} ubah={ubah} />;
}
