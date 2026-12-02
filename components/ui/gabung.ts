/** Gabungkan kelas CSS, lewati yang kosong/false. */
export function gabung(...kelas: (string | false | null | undefined)[]): string {
  return kelas.filter(Boolean).join(" ");
}
