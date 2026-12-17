<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Aturan Proyek CekCuan

Dipakai oleh Fasya dan Zikri (dan AI masing-masing). Kalau aturan di sini mau diubah, sepakati berdua dulu.

## Desain & komponen UI

Katalog hidup ada di `/design-system` (jalankan `npm run dev`). Cek di sana sebelum membuat komponen baru.

### Token (di `app/globals.css`)
- Pakai kelas token, **jangan tulis hex langsung** di komponen:
  - Dasar: `meja` (latar halaman, biru sangat pucat), `kertas` (kartu, isi input, lembar nota), `tinta` (teks utama, biru tua pulpen), `tinta-redup` (teks pendukung), `garis` (tepi kartu, pemisah baris), `garis-tegas` (tepi input, sumbu grafik)
  - Biru: `langit` (8ED1FC, biru pastel: tombol utama, tab aktif, bidang angka utama; teks di atasnya selalu `tinta`), `langit-tua` (1767A8: tautan, teks menonjol, batang grafik), `langit-muda` (E3F3FE: sorotan lembut, isi ikon duotone)
  - Status: `hijau`/`hijau-muda`, `kuning`/`kuning-terang`/`kuning-muda`, `merah`/`merah-muda`
  - Radius: `rounded-kontrol` (input, daftar), `rounded-kartu` (kartu), `rounded-full` (tombol, badge)
- Hijau/kuning/merah **untuk makna baik/buruk**: status harga, untung naik (hijau) atau turun (merah), rugi, dan galat. Aksi dan sorotan pakai biru, jangan hijau.
- **Dunia "buku tulis warung":** kartu putih bergaris tepi 2px `garis` di atas latar `meja`; baris dalam kartu dipisah garis putus-putus (`divide-y-2 divide-dashed divide-garis`). Tanpa gradasi. Kartu `gelap` (bidang biru pastel) untuk satu angka terpenting per layar. Cincin fokus keyboard tetap ada.
- **Terbaca di bawah matahari:** teks di atas biru pastel selalu `tinta`, jangan putih. Grafik dan garis tipis pakai `langit-tua` atau `tinta`, bukan `langit`, karena pastel terlalu pucat di atas putih.
- **Kartu tidak penuh teks:** keterangan kartu, petunjuk isian berupa teks, dan keterangan halaman hanya dibaca pembaca layar. Yang tampil: judul, angka, nama, dan pesan galat. Pakai `keteranganTampil` hanya untuk angka yang harus selalu terlihat. Jangan membuat kartu yang isinya cuma kabar "semua aman"; taruh sebagai cap kecil di bidang angka utama.
- Huruf: Poppins saja. Teks isi minimal 16px (`text-base`), angka pakai `tabular-nums`.
- Hanya tema terang. Tidak ada dark mode.

### Komponen (`@/components/ui`)
| Komponen | Pakai untuk |
| --- | --- |
| `KerangkaHalaman` | Kerangka tiap layar: judul, tombol kembali, aksi utama menempel di bawah. Beri `lebar` untuk layar berisi banyak data; form pendek biarkan sempit |
| `tab` di `KerangkaHalaman` | Navigasi bawah (putih, tab aktif biru pastel) di HP dan tablet. Hanya untuk Beranda, Harga, Simulasi, Usaha, dengan tombol bulat biru tua Catat jualan di tengah (di desktop jadi ikon sidebar biasa, di posisi yang sama). Layar isian memakai `kembaliKe` dan `aksiBawah`, tanpa tab |
| `DenganSidebar` | Bingkai biru pastel berisi sidebar ikon dan panel di desktop, dipasang sekali di `app/app/layout.tsx` dan `app/demo/layout.tsx`. Ikon tambahan lewat `TautanSamping` atau `KeteranganSamping` |
| `Memuat` | Kerangka saat data dimuat. Jangan menulis "Memuat..." sendiri |
| `Pilihan` | Pindah antara 2–3 tampilan setara, mis. jenis simulasi Promo / Bahan naik |
| `Dropdown` | Pilihan kecil di kepala kartu (mis. rentang grafik Beranda): tombol + daftar melayang. Isian form tetap select native |
| `Kisi`, `DuaKolom` | Susunan isi layar `lebar`. `Kisi` untuk kartu setara, `DuaKolom` untuk form + ringkasan. Di HP otomatis satu kolom |
| `Kartu` | Wadah konten: kertas putih bergaris tepi. `keterangan` hanya untuk pembaca layar (kecuali kartu pesan tanpa isi atau `keteranganTampil`); `ikon` untuk ikon duotone di kiri judul; `gelap` untuk bidang biru pastel |
| `Tombol`, `kelasTombol()` | Tombol, dan `<Link>` yang tampil seperti tombol. Satu tombol `utama` per layar; di dalam kartu `gelap` pakai varian `tinta` |
| `InputAngka` | **Semua** input uang/angka. Mengembalikan `number` atau `null`, tidak pernah string. `jenis`: `rupiah`, `bulat`, `persen` |
| `InputTeks` | Input teks biasa |
| `InputPassword` | Input password, dengan tombol mata untuk melihat isinya |
| `Rupiah` | **Semua** angka uang di layar. Jangan menulis "Rp" + angka sendiri |
| `BatangHarga` | Pembagian harga jual: potongan, kemasan, modal, untung. `KunciBatang` dan `TitikBagian` untuk arti warnanya. `DonatHarga` untuk satu ringkasan besar |
| `BadgeStatus` | Status harga, berbentuk cap stempel. Selalu warna + ikon + kata (Aman / Tipis / Rugi) |
| `Ikon*` | Ikon duotone buatan sendiri: garis `currentColor`, isi `--ikon-isi`. Ikon baru ditambah di `components/ui/ikon.tsx`, jangan pakai pustaka ikon |

Format angka untuk tampilan ada di `lib/format.ts` (`formatRupiah`, `formatAngka`). Hitungan tetap lewat `lib/pricing`.

### Aturan tampilan
- Mobile-first: desain untuk layar 360–400px dulu, target sentuh minimal 44px. Lalu cek di 1280px: jangan biarkan kolom HP di tengah layar kosong.
- Komponen dibuat sendiri; jangan pasang UI kit atau template (aturan lomba).
- Bahasa: Indonesia sehari-hari, sapaan "kamu", huruf kapital hanya di awal kalimat. Tombol pakai kata kerja yang jelas ("Simpan harga", bukan "Submit").
- Pesan galat menjelaskan cara memperbaiki: "Isi komisi. Tulis 0 kalau tidak ada.", bukan "Input tidak valid".
- Jangan pakai kata "POS" atau "template" di teks aplikasi.
- Animasi seperlunya, hanya sebagai respons aksi pengguna. `prefers-reduced-motion` sudah dihormati di `globals.css`.

> Aturan stack dan gaya kode akan ditambahkan Zikri di bagian terpisah.

## Alur Git

### Satu branch per fitur
- Tiap fitur F1–F10 dikerjakan di branch sendiri, dibuat dari `main` yang terbaru:
  ```
  git switch main
  git pull
  git switch -c fitur/f4-wizard-biaya
  ```
- Nama branch:
  - `fitur/fN-nama-singkat` untuk fitur, mis. `fitur/f1-landing`, `fitur/f5-profil-kanal`
  - `fix/nama-singkat` untuk perbaikan bug yang lebih dari sekadar satu baris
- Di dalam branch boleh commit berkali-kali. PR dibuka setelah fiturnya bisa dipakai.

### Boleh langsung ke `main`
Hanya untuk perubahan kecil yang tidak mengubah perilaku aplikasi:
- dokumen (`*.md`), termasuk `CHANGELOG.md`
- typo, komentar, perbaikan satu baris

Selalu `git pull` sebelum push ke `main`.

### Pull request
- Partner mereview PR sebelum merge: Fasya mereview PR Zikri, Zikri mereview PR Fasya.
- Sebelum membuka PR, pastikan lulus:
  ```
  npm test
  npm run lint
  npm run build
  ```
- Kalau PR mengubah `lib/types.ts` atau `lib/pricing`, **sebutkan di deskripsi PR**. Dua bagian ini dipakai hampir semua fitur.
- Tiap PR yang mengubah perilaku aplikasi menambah satu baris di `CHANGELOG.md` bagian `[Belum Dirilis]` (lihat aturan pengisian di file itu).

### Untuk AI
- Jangan push, merge, atau commit ke `main` untuk pekerjaan fitur; buat branch fitur dulu.
- Jangan pakai `git push --force` ke `main`.
- Semua hitungan harga lewat `lib/pricing`, jangan dihitung ulang di komponen UI.
- Semua uang dalam rupiah bulat (integer), sesuai `lib/types.ts`.
