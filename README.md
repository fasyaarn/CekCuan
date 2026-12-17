# CekCuan

CekCuan membantu UMKM kuliner rumahan menentukan harga jual di tiap kanal (jual langsung, WhatsApp, ojol) **sebelum** harga itu dipasang, supaya tidak rugi tanpa sadar.

Dibuat oleh Fasya dan Zikri untuk Web Application Competition TECHCOMFEST 2027, sub-tema Economy & Digital Empowerment (SDG 8).

## Masalah yang diselesaikan

Banyak penjual memasang satu harga untuk semua kanal. Contoh seporsi ayam geprek dengan modal Rp12.000, dijual Rp17.000 di ojol:

| | |
| --- | ---: |
| Harga jual | Rp17.000 |
| Komisi ojol (contoh 20%) | −Rp3.400 |
| Kemasan | −Rp1.500 |
| Modal per porsi, termasuk gas, listrik, dan tenaga | −Rp12.000 |
| **Untung** | **Rp100** |

CekCuan menghitung mundur dari potongan tiap kanal. Untuk untung Rp3.000 per porsi, geprek ini perlu dijual minimal Rp15.000 secara langsung, Rp16.500 lewat WhatsApp, dan Rp21.000 di ojol.

## Coba tanpa daftar

Buka halaman depan, tekan **Coba demo**, lalu pilih usaha contoh: ayam geprek, kedai kopi, atau seblak. Semua usaha contoh fiktif dan sudah berisi catatan jualan tiga bulan, jadi rekapan di Beranda langsung terlihat. Data demo hanya disimpan di browser.

## Fitur

| Fitur | Mode demo | Akun |
| --- | --- | --- |
| Menu, bahan, dan modal per porsi | `/demo/menu` | `/app/menu` |
| Biaya tersembunyi: gas, listrik, tenaga, alat | Dari usaha contoh | `/app/biaya` |
| Kanal jualan: komisi, pajak, kemasan, target untung | Dari usaha contoh | `/app/kanal` |
| Harga minimal per kanal dan status Aman, Tipis, atau Rugi | `/demo/harga` | `/app/harga` |
| Catat jualan harian dan untung riil | `/demo/catat` | `/app/catat` |
| Beranda: rekapan untung per hari, minggu, atau bulan, per kanal, per menu, dan harga yang perlu dinaikkan | `/demo` | `/app` |
| Simulasi promo dan bahan naik | `/demo/simulasi` | `/app/simulasi` |
| Etalase publik dengan pesanan lewat WhatsApp | – | `/app/etalase`, tampil di `/toko/[alamat]` |

CekCuan bukan aplikasi kasir: tidak ada transaksi satu per satu, pembayaran, atau struk.

## Cara menghitung harga

```
harga minimal = (modal + kemasan + biaya tetap per transaksi + target untung)
                ÷ (1 − komisi% − pajak%)
```

- Hasilnya dibulatkan ke atas ke kelipatan Rp500.
- Semua uang disimpan dan dihitung sebagai rupiah bulat.
- Status **Aman** berarti untung mencapai target, **Tipis** berarti untung di bawah target, dan **Rugi** berarti impas atau minus.
- Simulasi promo menganggap komisi dihitung dari harga setelah diskon.
- Untung pada catatan jualan lama dihitung dari harga dan modal yang berlaku sekarang.

Semua rumus ada di [`lib/pricing`](lib/pricing) dan diuji dengan Vitest. Angka komisi di aplikasi hanya contoh dan bisa diubah, karena tarif tiap platform bisa berbeda dan berubah.

## Menjalankan di komputer sendiri

Butuh Node.js 22.12 atau lebih baru.

```bash
git clone https://github.com/fasyaarn/CekCuan.git
cd CekCuan
npm ci
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000). Halaman depan dan mode demo langsung bisa dipakai tanpa database.

### Mengaktifkan akun dan etalase

Halaman `/masuk`, `/app`, dan `/toko` butuh proyek [Supabase](https://supabase.com).

1. Buat proyek Supabase, lalu buat file `.env.local` di folder utama:

   ```
   NEXT_PUBLIC_SUPABASE_URL=https://<id-proyek>.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<publishable key>
   ```

2. Terapkan semua migrasi di `supabase/migrations`:

   ```bash
   npx supabase login
   npx supabase link --project-ref <id-proyek>
   npx supabase db push --remote
   ```

   Migrasi `tutup_fungsi_rls_auto_enable` menganggap fungsi `rls_auto_enable()` sudah ada di proyek. Kalau `db push` berhenti karena fungsi itu tidak ditemukan, migrasi tersebut tidak diperlukan. Tandai sebagai selesai, lalu ulangi `db push`:

   ```bash
   npx supabase migration repair --remote --status applied 20261202071609
   ```

3. Di pengaturan Auth Supabase, matikan konfirmasi email supaya akun baru langsung aktif.
4. Jalankan ulang `npm run dev`.

### Perintah

| Perintah | Kegunaan |
| --- | --- |
| `npm run dev` | Server pengembangan |
| `npm test` | Semua test |
| `npm run lint` | Cek ESLint |
| `npm run build` | Build produksi |
| `npm start` | Menjalankan hasil build |

## Teknologi

- **Next.js 16** (App Router), **React 19**, dan **TypeScript**
- **Tailwind CSS 4**. Komponen dan ikon dibuat sendiri, tanpa template atau UI kit. Katalognya ada di `/design-system`.
- **Supabase**: database Postgres dan login
- **Vitest** untuk test
- **GitHub Actions** memanggil Supabase tiap hari supaya proyek gratisnya tidak dijeda. Butuh secret `SUPABASE_URL` dan `SUPABASE_PUBLISHABLE_KEY`.

## Struktur folder

```
app/
  (landing)/        halaman depan
  demo/             mode demo tanpa login
  masuk/            masuk dan daftar
  app/              halaman untuk akun
  toko/[slug]/      etalase publik
  design-system/    katalog komponen
components/
  ui/               komponen dasar (dipakai semua layar)
  beranda/ …        layar yang dipakai bersama oleh demo dan akun
lib/
  types.ts          bentuk data bersama
  pricing/          semua rumus harga
  demo/             usaha contoh, ringkasan, catatan jualan, dan rekapan beranda
  harga/            isian harga dan pembagian harga untuk digambar
  simulasi/         simulasi harga bahan naik
  supabase/         baca data dan sesi login
supabase/migrations/  skema database dan aturan akses
docs/plans/         rencana fitur
```

## Keamanan data

- **Mode demo:** menu, harga, dan catatan tersimpan di `localStorage` browser dan tidak dikirim ke server.
- **Akun:** Row Level Security aktif di semua tabel, jadi tiap akun hanya bisa membaca dan mengubah data usahanya sendiri. Isian juga diperiksa ulang di server sebelum disimpan.
- **Etalase:** mati sampai diaktifkan pemilik. Pengunjung hanya bisa membaca nama usaha, nomor WhatsApp, nama menu, dan harga jual. Modal, resep, dan biaya tidak ikut terbuka.
- **Password** dikelola Supabase Auth dan tidak disimpan di tabel aplikasi.

## Penggunaan AI

Kami memakai asisten AI untuk membantu menulis kode, test, dan dokumentasi di seluruh bagian aplikasi. Masalah yang diangkat, cakupan fitur, dan pembagian kerja disusun tim di [dokumen rencana](Rencana_CekCuan_TECHCOMFEST_2027.md).

Aturan yang sama untuk kami dan AI ditulis di [`AGENTS.md`](AGENTS.md), misalnya semua hitungan harga harus lewat `lib/pricing` dan tidak boleh memakai template. Aplikasinya sendiri tidak memakai AI dan tidak mengirim data pengguna ke layanan AI.

## Tim

| | Fitur utama |
| --- | --- |
| **Fasya** | Database dan login, mesin hitung harga, biaya tersembunyi, kanal, harga per kanal, etalase, simulasi promo |
| **Zikri** | Design system, halaman depan, mode demo, menu dan bahan, catat jualan, rekapan beranda, simulasi bahan naik |

Riwayat perubahan ada di [`CHANGELOG.md`](CHANGELOG.md).
