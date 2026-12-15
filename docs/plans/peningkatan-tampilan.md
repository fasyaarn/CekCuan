# Rencana: CekCuan naik dari kesan MVP

Disusun 15 Des 2026. Status: Tahap 1 selesai dan masuk satu PR dari `fitur/visual-harga`, menunggu review Fasya.

## Keputusan yang sudah diambil

- **Arah visual:** matangkan yang ada. Warna, huruf, logo, dan token di `app/globals.css` tetap.
- **Tenggat:** Tahap 1 selesai 16 Des. Tanggal 17 Des untuk bug bash dan video. Tahap 2 sesudah submit.
- **Tujuan produk tetap:** membantu memutuskan harga sebelum jualan. Tidak ada kasir, pembayaran, stok, atau laba rugi.
- Ini mengubah kesepakatan feature freeze 15 Des, jadi Fasya perlu setuju.

## Kenapa sekarang terasa MVP

1. **Beranda akun hanya daftar tombol.** Tujuh kartu dengan bentuk sama, tanpa satu pun angka untung atau peringatan harga.
2. **Tidak ada navigasi tetap.** Pindah dari Harga ke Promo harus kembali ke Beranda dulu.
3. **Angka hanya teks.** "Untung Rp100 dari Rp17.000" adalah inti cerita, tapi tidak terlihat ke mana Rp16.900 sisanya pergi.
4. **Demo lebih miskin dari akun.** Juri kemungkinan besar masuk lewat demo, tapi simulasi promo tidak ada di sana dan catatan jualannya kosong.

## Tahap 1: sebelum submit

**Status 15 Des:** 1A sampai 1E selesai. Digabung jadi satu PR karena bagian-bagiannya saling memakai. Beranda (1B) kemudian diperluas jadi dashboard rekapan, lihat [`dashboard-beranda.md`](dashboard-beranda.md).

Urut prioritas. Tiap bagian satu PR dan bisa dirilis sendiri. Kalau waktu habis, potong dari bawah.

### 1A. Visual pembagian harga

Satu batang mendatar per kanal yang membagi harga jual menjadi modal, komisi dan potongan, kemasan, dan untung.

- Komponen baru `components/ui/batang-harga.tsx`, angkanya dari `hitungUntung()` di `lib/pricing`.
- Potongan biaya memakai turunan tinta dan nila. Hanya bagian untung yang memakai warna status, sesuai aturan AGENTS.md.
- Kalau rugi, tampilkan bagian yang tidak tertutup harga beserta angkanya, bukan batang minus.
- Dipakai di `/app/harga`, `/demo`, simulasi promo, dan kartu contoh di halaman depan.
- Sekalian satukan `KartuMenu` dan `BarisHarga`, yang sekarang ditulis dua kali di demo dan akun.

**Selesai bila:** jumlah semua bagian sama persis dengan harga jual (ada test), terbaca di layar 360px, dan pembaca layar mendapat rincian yang sama dalam teks.

**Tambahan 15 Des:** tampilan desktop ikut dikerjakan di sini (`KerangkaHalaman lebar`, `Kisi`, `DuaKolom`). Bagian berikutnya wajib mengikuti: dirancang untuk HP dan 1280px sekaligus.

### 1B. Beranda dengan ringkasan

Urutan isi untuk akun yang datanya lengkap:

1. **Untung 7 hari:** satu angka besar dan grafik batang harian. Ketuk batang untuk membuka catatan hari itu.
2. **Yang perlu kamu lakukan:** paling banyak tiga harga yang rugi atau tipis, dengan harga minimalnya. Kalau semua aman, cukup satu kalimat.
3. **Untung yang bisa ditambah:** selisih untung 7 hari itu kalau porsi yang sama dijual di harga minimal. Ini angka dampak yang diminta kriteria lomba, dan ditulis sebagai perkiraan karena pembeli bisa berkurang saat harga naik.
4. **Catat jualan hari ini** sebagai satu-satunya tombol utama.

Akun baru melihat langkah Menu → Biaya → Kanal → Harga dengan tanda selesai, bukan grafik kosong.

- Hitungan di `lib/demo/catatan.ts` (memakai `hitungUntungRiil`), komponen dipakai bersama demo dan akun.
- Grafik dibuat sendiri dengan SVG, tanpa pustaka.
- Usaha contoh di demo diberi catatan 7 hari terakhir yang dibuat saat contoh dipilih, supaya juri langsung melihat grafiknya.

**Selesai bila:** benar untuk 0, 1, dan 7 hari catatan, untuk hari rugi, dan untuk untung di atas Rp1.000.000.

### 1C. Navigasi bawah

Di desktop, navigasi ini menjadi menu di atas halaman, bukan bilah bawah.

Empat tab: **Beranda, Harga, Simulasi, Usaha**.

- Usaha berisi menu dan bahan, biaya, kanal, etalase, dan keluar.
- Layar isian (form menu, wizard biaya, catat jualan) tetap fokus: tombol kembali dan tombol simpan, tanpa tab.
- Demo memakai tab yang sama dengan awalan `/demo`.
- Ikon baru ditambah di `components/ui/ikon.tsx`. Target sentuh minimal 44px.

**Selesai bila:** tombol simpan tidak pernah tertutup tab, tab aktif jelas, dan tetap pas saat dibuka sebagai aplikasi di iPhone.

### 1D. Simulasi bahan naik

Pilih bahan, geser kenaikan harganya, lalu lihat menu dan kanal yang turun dari Aman ke Tipis atau Rugi beserta harga aman yang baru.

- Tidak mengubah data sampai pengguna menekan "Pakai harga bahan ini".
- Hitungan memakai `ringkasUsaha()` dengan harga bahan sementara, tanpa rumus baru.
- Satu halaman Simulasi dengan dua pilihan: Promo dan Bahan naik. Keduanya tersedia di demo.

**Selesai bila:** hasil simulasi sama dengan hasil setelah harga bahan benar-benar diubah (ada test).

### 1E. Sentuhan akhir

- Kerangka pemuatan yang bentuknya mirip isi, mengganti teks "Memuat...".
- Transisi 150–250 ms saat status atau angka berubah. `prefers-reduced-motion` sudah dihormati.
- Halaman tidak ditemukan dan halaman galat dengan bahasa dan tampilan CekCuan.

## Tahap 2: setelah submit, menuju final 27 Jan

Hanya kalau panitia membolehkan karya diperbarui (pertanyaan nomor 2 untuk narahubung).

- **Bagikan etalase:** kode QR dan gambar daftar menu siap cetak atau kirim. Butuh satu pustaka kecil untuk QR.
- **Untung tersimpan per catatan,** supaya untung hari lama tidak berubah saat harga diubah. Butuh migrasi database.
- Riwayat mingguan dan bulanan, dan tampilan layar lebar.

Tombol "Bagikan ke WhatsApp" untuk tautan etalase, tanpa QR, kecil dan boleh ikut Tahap 1 kalau ada sisa waktu.

## Yang tidak disentuh

Rumus di `lib/pricing`, bentuk data di `lib/types.ts`, skema database, alur login, dan etalase pembeli.

## Risiko

| Risiko | Penanganan |
| --- | --- |
| Hosting belum ada | Dahulukan. Tanpa URL, peningkatan ini tidak bisa dinilai |
| Bug baru menjelang submit | Satu PR per bagian; test, lint, dan build tiap PR; tidak ada fitur baru setelah 16 Des |
| Bentrok dengan kerjaan Fasya | `/app/harga` dan `/app/promo` buatan Fasya. Beri tahu sebelum 1A dan 1D mulai |
| Video merekam tampilan lama | Rekam setelah Tahap 1 digabung |

## Pengecekan tiap bagian

Layar 360, 390, dan 1280px; data kosong, nama menu panjang, dan untung minus; keyboard dan kontras; `impeccable detect` pada file yang diubah; baris baru di `CHANGELOG.md`.
