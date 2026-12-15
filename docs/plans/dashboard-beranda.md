# Rencana: dashboard rekapan di Beranda

Disusun 15 Des 2026. Status: selesai dikerjakan di branch `fitur/visual-harga`, menunggu review Fasya.

Beranda sekarang baru menjawab "untung berapa 7 hari ini". Dashboard menambah tiga jawaban: uangnya habis ke mana, kanal mana yang paling menghasilkan, dan menu mana yang paling menghasilkan.

Semua angka berasal dari catatan jualan, harga terpasang, modal, dan potongan kanal yang sudah tersimpan. Tidak ada perubahan database, `lib/types.ts`, atau rumus di `lib/pricing`.

## Pilihan periode

Dua pilihan di atas halaman: **7 hari** (awal) dan **4 minggu**. Semua bagian rekapan ikut berubah.

Empat minggu dipilih, bukan 30 hari, karena jumlah hari Sabtu dan Minggunya selalu sama, jadi adil saat dibandingkan. Grafiknya menjadi 4 batang mingguan; 30 batang harian terlalu kecil untuk ditekan di HP.

## Yang ditampilkan, sesuai urutan di HP

| # | Bagian | Isi | Pertanyaan yang dijawab |
| --- | --- | --- | --- |
| 1 | Angka utama | Untung (paling besar), uang dari pembeli, porsi terjual, rata-rata untung per porsi | Periode ini hasilnya bagaimana? |
| 2 | Grafik untung | Batang harian atau mingguan, dan tombol "Catat jualan hari ini" | Kapan ramai, kapan rugi? |
| 3 | Uangnya ke mana | Satu `BatangHarga` untuk seluruh penjualan: potongan, kemasan, modal, untung | Kenapa jualan banyak tapi untung sedikit? |
| 4 | Naikkan harga ini dulu | Sudah ada: tiga harga paling bermasalah dan perkiraan tambahan untung | Apa yang harus dilakukan? |
| 5 | Per kanal | Porsi, untung, dan untung per porsi tiap kanal | Kanal mana yang layak didorong? |
| 6 | Per menu | Porsi dan untung tiap menu, dari yang paling menghasilkan. Lima teratas, sisanya dibuka lewat "Lihat semua" | Menu mana yang menopang, mana yang membebani? |

Di bawah untung ada pembanding "Periode sebelumnya Rp…, … hari tercatat". Pembanding hanya muncul kalau periode sebelumnya punya catatan, dan selalu menyebut jumlah hari tercatat supaya periode yang bolong tidak terlihat seperti penurunan.

## Susunan desktop

- Baris 1: empat angka utama selebar halaman.
- Baris 2: kolom lebar berisi grafik lalu uangnya ke mana; kolom sempit berisi "Naikkan harga ini dulu". Uangnya ke mana ditaruh di bawah grafik supaya kolom kiri tidak berakhir lebih dulu. Kalau semua harga sudah aman, kartu ini pindah ke kolom sempit.
- Baris 3: per kanal dan per menu, dua kolom.

## Yang sengaja tidak ditampilkan

- **Margin dalam persen:** pengguna berpikir dalam rupiah per porsi, dan seluruh aplikasi memakai itu.
- **Diagram lingkaran dan grafik tambahan:** per kanal dan per menu lebih mudah dibaca sebagai daftar dengan angka.
- **Jam ramai, pembeli, stok, dan utang:** datanya tidak dicatat, dan CekCuan bukan aplikasi kasir.
- **Unduh laporan:** belum dibutuhkan untuk lomba.

## Batas yang harus ditulis di layar

Untung hari lama dihitung dengan **harga dan modal sekarang**, karena catatan hanya menyimpan jumlah porsi. Jadi pembanding periode menunjukkan perubahan jumlah jualan, bukan dampak kenaikan harga. Keterangan "Dihitung dengan harga dan modal sekarang" tetap tampil. Menyimpan untung per catatan butuh migrasi database dan tetap di Tahap 2.

## Keadaan khusus

- Belum ada catatan: ajakan mencatat dan "Naikkan harga ini dulu" saja; kartu rekapan tidak ditampilkan kosong.
- Porsi yang harganya belum dipasang: disebut jumlahnya, tidak ikut dijumlah.
- Total rugi: angka merah dengan kata "Rugi", dan batang uang memakai arsiran "Belum tertutup".
- Hanya satu kanal atau satu menu: kartu daftarnya tidak ditampilkan, karena isinya sama dengan angka utama.

## Pengerjaan

1. `lib/demo/catatan.ts`: `ringkasMinggu` diperluas menjadi ringkasan per periode, dengan rincian uang, per kanal, per menu, dan periode sebelumnya. Test ditulis dulu.
2. `lib/demo/contoh.ts`: catatan contoh ditambah dari 6 hari menjadi 4 minggu, supaya kedua pilihan periode terisi di demo.
3. `components/beranda/`: angka utama, uangnya ke mana, per kanal, per menu. Dipakai akun dan demo.
4. Cek di 360, 768, dan 1280px.

**Selesai bila:** jumlah per kanal, jumlah per menu, dan jumlah grafik masing-masing sama persis dengan untung di angka utama; potongan + kemasan + modal + untung sama dengan uang dari pembeli; dan semuanya benar untuk 0 catatan, periode rugi, serta untung di atas Rp1.000.000 (semua ada test).
