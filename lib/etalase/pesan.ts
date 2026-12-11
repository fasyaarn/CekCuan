/** Pesanan dari etalase menjadi tautan WhatsApp. */
import { formatRupiah } from "../format";

export interface MenuEtalase {
  id: string;
  nama: string;
  harga: number;
}

export interface Etalase {
  nama: string;
  nomorWa: string;
  menu: MenuEtalase[];
}

export function totalPesanan(menu: MenuEtalase[], jumlah: Record<string, number>): number {
  return menu.reduce((total, m) => total + m.harga * (jumlah[m.id] ?? 0), 0);
}

export function tautanPesan(etalase: Etalase, jumlah: Record<string, number>): string {
  const baris = etalase.menu
    .filter((m) => jumlah[m.id] > 0)
    .map((m) => `- ${jumlah[m.id]}x ${m.nama} (${formatRupiah(m.harga * jumlah[m.id])})`);
  const teks = [
    `Halo ${etalase.nama}, aku mau pesan:`,
    ...baris,
    `Total: ${formatRupiah(totalPesanan(etalase.menu, jumlah))}`,
  ].join("\n");
  return `https://wa.me/${etalase.nomorWa}?text=${encodeURIComponent(teks)}`;
}
