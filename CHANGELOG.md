# Changelog

Semua perubahan penting di CekCuan dicatat di sini.

Format mengikuti [Keep a Changelog](https://keepachangelog.com/id-ID/1.1.0/).

## Cara mengisi

- Tiap PR yang mengubah perilaku aplikasi **wajib menambah satu baris** di bagian `[Belum Dirilis]`.
- Tulis dari sudut pandang pengguna atau partner, bukan daftar file. Cantumkan kode fitur (F1–F10) dan nama PJ.
- Pakai kelompok ini: **Ditambahkan** (fitur baru), **Diubah** (perilaku yang berubah), **Diperbaiki** (bug), **Dihapus**.
- Saat submit (18 Des) dan saat final (27 Jan), isi `[Belum Dirilis]` dipindah ke versi baru dengan tanggalnya.

## [Belum Dirilis]

### Ditambahkan
- Halaman Akun (`/app/akun`): lihat email, nama usaha, dan alamat etalase, ganti password (password lama dicek dulu), dan keluar. Dibuka dari ikon orang di bawah sidebar (desktop) atau di kanan atas Beranda (HP); tombol Keluar pindah ke sini. `DESIGN.md` mencatat sistem tampilan "buku tulis warung". (Zikri)
- Peringatan bahan naik: setelah bahan disimpan dengan harga lebih mahal atau isi lebih sedikit, langsung terlihat harga mana yang jadi Tipis atau Rugi beserta harga minimal barunya, dengan tombol Ubah harga. Ada di akun dan mode demo. (Fasya)
- Beranda menjadi dashboard rekapan 7 hari atau 4 minggu: untung, uang dari pembeli, porsi terjual, grafik untung, ke mana uangnya pergi, untung per kanal dan per menu, harga yang perlu dinaikkan, dan perkiraan untung yang bisa ditambah. Akun baru melihat langkah persiapannya. (Zikri)
- Simulasi bahan naik: lihat harga mana yang jadi tipis atau rugi kalau satu bahan naik, sebelum mengubah data. (Zikri)
- Mode demo: contoh langsung berisi catatan empat minggu, harga per kanal bisa diubah, dan simulasi promo tersedia. (Zikri)
- Halaman tidak ditemukan dan halaman galat dengan bahasa CekCuan. (Zikri)
- Keep-alive Supabase: GitHub Actions memanggil fungsi kecil `keep_alive()` di database tiap hari (bisa juga dijalankan manual dari tab Actions), supaya proyek Supabase gratis tidak dijeda saat juri membuka aplikasi. Fungsi itu hanya menjawab angka 1 dan tidak membaca tabel; pengunjung tanpa login tetap tidak bisa mengakses data. (Fasya)
- Changelog ini. (Zikri)
- Design system dan komponen dasar: warna nila dengan warna status hijau/kuning/merah, huruf Plus Jakarta Sans, tombol, kartu, input angka rupiah/persen yang ramah HP, badge status harga, tampilan angka rupiah, dan kerangka halaman mobile. Katalognya bisa dilihat di `/design-system`. (Zikri)
- F1 Landing page: masalah "Rp17.000 di ojol, untung Rp100" langsung dalam angka, rincian potongan per porsi, tiga langkah cara kerja dengan harga minimal per kanal, penjelasan penyimpanan data, dan tombol "Coba demo". Logo dan ikon tab buatan sendiri menggantikan aset bawaan Next.js. (Zikri)
- Aturan alur Git di `AGENTS.md`: satu branch per fitur, review PR oleh partner, wajib isi changelog. (Fasya)
- Database Supabase (Fasya):
  - Tabel sesuai `lib/types.ts`: `usaha`, `bahan`, `menu`, `item_resep`, `biaya_tetap`, `kanal`, `harga_terpasang`, `catatan_jualan`, `item_jualan`. Satu akun = satu usaha.
  - Pengaman di database: uang selalu rupiah bulat, angka negatif ditolak, komisi + pajak harus di bawah 100%.
  - Row Level Security di semua tabel: user hanya bisa membaca dan mengubah data usahanya sendiri.
  - Data API hanya dibuka untuk user yang sudah login; pengunjung tanpa login ditolak. Etalase publik (F7) belum dibuka.
  - Fungsi bawaan Supabase `rls_auto_enable()` ditutup dari Data API; Security Advisor bersih.
- Next.js terhubung ke Supabase: client untuk browser dan server, `proxy.ts` untuk menjaga sesi login di area `/app`, dan tipe TypeScript yang di-generate dari database. (Fasya)
- Masuk dan daftar dengan email + password di `/masuk`, lewat link Masuk di landing: akun langsung aktif tanpa konfirmasi email, password minimal 8 karakter dengan huruf besar, huruf kecil, dan angka (ada tombol mata untuk melihat isinya), dan pesan galat menjelaskan cara memperbaikinya tanpa menghapus email yang sudah diketik. Beranda `/app` hanya terbuka setelah masuk dan punya tombol keluar. Komponen baru `InputPassword` ada di `/design-system`. (Fasya)
- F2 Contoh menu dan mode demo di `/demo`, tanpa daftar: pilih usaha contoh (ayam geprek, kedai kopi, atau seblak), lalu langsung terlihat modal per porsi tiap menu, harga minimal dan status Aman/Tipis/Rugi di tiap kanal, rincian bahan dan biaya lain, serta potongan tiap kanal. Data tersimpan di browser (localStorage), tetap ada setelah halaman dibuka ulang, dan bisa dihapus untuk memilih contoh lain. (Zikri)
- F3 Kelola menu dan bahan di mode demo (`/demo/menu`): tambah, ubah, dan hapus menu beserta takaran bahan per porsi, dengan modal per porsi yang langsung dihitung ulang saat takaran diubah. Bahan baru bisa ditambahkan tanpa meninggalkan form menu. Harga bahan bisa diubah kalau harga di pasar naik, dan bahan yang masih dipakai di resep tidak bisa dihapus. Saat simpan gagal, layar pindah ke isian yang salah. Tiap menu di ringkasan demo punya tombol Ubah. (Zikri)
- F8 Catat jualan di mode demo (`/demo/catat`), lewat tombol "Catat jualan hari ini" di ringkasan demo: isi berapa porsi tiap menu yang terjual di tiap kanal, lalu untung riil hari itu langsung terlihat (total dan per kanal), sudah dipotong modal, biaya lain, komisi, dan kemasan. Menu yang terjual di bawah target untung muncul dengan harga minimal dan untung yang didapat kalau harganya dinaikkan. Satu catatan per tanggal, bisa dibuka lagi dan diubah dari daftar catatan sebelumnya. (Zikri)
- F8 Catat jualan untuk akun di `/app/catat`, tersimpan di Supabase dan bisa dibuka dari kartu "Catat jualan" di beranda. Layarnya sama dengan mode demo: isi porsi per menu dan kanal, lihat untung riil, saran harga, dan catatan sebelumnya. Isian diperiksa ulang di server. Di demo dan akun, tanggal yang belum lewat dan jumlah di atas 10.000 porsi sekarang ditolak dengan pesan yang jelas. (Zikri)
- CekCuan bisa dipasang di layar utama HP lewat menu browser ("Tambahkan ke layar utama" atau "Instal aplikasi"), lalu terbuka seperti aplikasi tanpa bilah alamat. Tetap butuh internet. (Zikri)
- F4 Wizard biaya tersembunyi di `/app/biaya`: tujuh langkah pendek dengan pertanyaan sehari-hari (porsi sehari dan sebulan, gas, listrik, tenaga sendiri, alat, biaya lain). Langkah yang tidak dipakai bisa dilewati, biaya per porsi tiap langkah langsung terlihat, dan ringkasannya disimpan ke Supabase. Ada tombol isi contoh warung geprek (total Rp2.000 per porsi). Beranda menampilkan total biaya tersembunyi per porsi dengan tombol Ubah. Akun yang belum punya usaha dibuatkan usaha sementara ("Usaha saya") saat pertama menyimpan. (Fasya)
- F5 Profil kanal di `/app/kanal`: atur potongan tiap tempat jualan (komisi platform, pajak atau biaya layanan, potongan rupiah per pesanan, dan kemasan) plus target untung per porsi. Tiap kolom diberi contoh, mis. "ojol 20%, jual langsung dan WA: 0". Akun baru mulai dari tiga kanal contoh (jual langsung, WA, ojol 20%). Tiap kanal menampilkan rincian per baris kalau satu porsi dijual Rp20.000: harga jual, tiap potongan, dan sisa untuk modal dan untung, dengan peringatan merah kalau sisanya habis. Kanal bisa ditambah (maksimal 10) dan dihapus; hapus baru terjadi saat disimpan dan bisa dibatalkan. Beranda menampilkan daftar kanal dan target untung. (Fasya)
- F6 Harga per kanal di `/app/harga`: tiap menu menampilkan modal per porsi, harga minimal di tiap kanal (sudah dibulatkan ke Rp500), harga yang dipasang, untung, dan status Aman/Tipis/Rugi, plus ringkasan berapa harga yang belum mencapai target. Harga bisa diubah per menu dengan status yang langsung berubah saat mengetik, dan ada tombol pakai harga minimal di semua kanal. Kalau kanal belum diatur atau biaya tersembunyi belum dihitung, halaman mengarahkan ke sana. Menu untuk akun dibaca dari Supabase; selama menu belum bisa ditambah dari akun, halaman menampilkan "Belum ada menu". (Fasya)
- F3 Menu dan bahan untuk akun di `/app/menu`, tersimpan di Supabase: tambah, ubah, dan hapus menu beserta takaran bahan per porsi, dan bahan belanja dengan harga sekali beli. Layarnya sama dengan mode demo (form dipakai bersama), termasuk modal per porsi yang langsung dihitung ulang dan tambah bahan baru dari form menu. Isian diperiksa ulang di server, dan bahan yang masih dipakai di resep tidak bisa dihapus. Beranda menampilkan kartu menu, dan langkah pertama untuk akun baru sekarang "Tambah menu". (Zikri)
- F9 Simulasi promo di `/app/promo`: pilih menu dan kanal, isi harga normal (otomatis diisi harga yang dipasang atau harga minimal) dan diskon yang ditanggung sendiri, lalu langsung terlihat untung atau rugi per porsi dengan rincian dari harga normal sampai uang yang diterima, berapa untung yang hilang karena promo, dan batas aman diskon (supaya tidak rugi dan supaya untung tetap sesuai target). Asumsi komisi dari harga setelah diskon ditulis di layar. Beranda punya kartu "Simulasi promo". `lib/pricing` bertambah `batasDiskon()`. (Fasya)
- F7 Etalase digital: atur nama usaha, alamat, nomor WhatsApp, dan kanal harga di `/app/etalase`, lalu bagikan `/toko/[alamat]`. Pembeli tanpa login memilih jumlah, melihat total, dan mengirim pesanan lewat WhatsApp. Etalase mati sampai diaktifkan, dan yang terbaca publik hanya nama usaha, nomor WA, nama menu, dan harga jual (lewat fungsi database `ambil_etalase`). **Perlu menerapkan migrasi `etalase`.** Dikerjakan Fasya, menggantikan Zikri.

### Diubah
- Logo resmi CekCuan (warung dengan centang dan panah naik) dipakai di sidebar, halaman depan, halaman Masuk, favicon, dan ikon aplikasi di HP. Tulisan "CekCuan" dua warna: "Cek" biru tua, "Cuan" biru. Di halaman Akun, kartu Keluar selalu paling bawah. (Zikri)
- Tampilan baru "buku tulis warung": biru pastel yang lembut dan tetap terbaca di bawah sinar matahari, kartu putih bergaris tepi seperti halaman buku, huruf Poppins, ikon duotone, status Aman/Tipis/Rugi seperti cap stempel, tombol lebih besar, dan kartu tanpa teks penjelas yang panjang. Beranda dibuka dengan satu bidang biru berisi untung periode ini, panah naik/turun, tiga angka pendukung, dan status harga. Catat jualan pindah ke tombol bulat di tengah tab bawah (HP) dan ikon sidebar (desktop). Donat "Uangnya ke mana" bisa disorot per bagian. Halaman depan, logo, dan ikon aplikasi ikut diperbarui. (Zikri)
- Rentang rekapan Beranda sekarang dipilih lewat dropdown di kartu grafik: per hari (7 hari), per minggu (4 minggu), atau per bulan (3 bulan, tiap bulan 30 hari). Seluruh rekapan di halaman ikut berubah. (Fasya)
- Tampilan baru bertema terang berpalet biru: latar putih, kartu biru muda, tanpa border dan tanpa gradasi. Di desktop ada sidebar ikon di dalam bingkai biru tua (Beranda, Harga, Simulasi, Usaha, dan keluar); di HP navigasinya di bawah. Beranda punya empat kartu angka dengan untung di kartu biru tua, grafik untung dengan batang datar, dan donat "Uangnya ke mana". Jalan pintas ke menu, biaya, kanal, dan etalase ada di halaman Usaha. (Fasya)
- Navigasi utama Beranda, Harga, Simulasi, dan Usaha: di bawah layar pada HP, di atas pada desktop. Pengaturan menu, biaya, kanal, dan etalase pindah ke Usaha. `/app/promo` menjadi `/app/simulasi`. (Zikri)
- Kerangka pemuatan menggantikan teks "Memuat...". (Zikri)
- Tampilan desktop: beranda, harga, promo, kanal, menu, catat, biaya, etalase, toko, dan demo memakai lebar layar dengan beberapa kolom. Ringkasan modal, untung, dan biaya ikut terlihat di samping isian. Di HP susunannya tetap satu kolom. (Zikri)
- Harga jual sekarang digambar sebagai batang: berapa yang habis untuk potongan kanal, kemasan, dan modal, dan berapa yang jadi untung. Kalau rugi, bagian yang belum tertutup terlihat merah. Ada di harga per kanal, demo, simulasi promo (dibandingkan dengan tanpa promo), dan halaman depan. Kartu menu di demo dan akun sekarang satu komponen. (Zikri)
- F6: menu yang belum punya harga sama sekali bisa langsung diisi lewat tombol "Pakai harga minimal" (sekali klik, tersimpan di semua kanal), dan tetap bisa diubah lewat "Ubah harga". (Fasya)
- Nama aplikasi berganti dari Harga Aman menjadi CekCuan, di aplikasi, dokumen, dan nama package. (Zikri)

### Diperbaiki
- Rekapan "Per bulan" di mode demo sekarang terisi: usaha contoh berisi catatan jualan tiga bulan. Demo yang sudah pernah dibuka perlu "Ganti contoh usaha" di halaman Usaha. (Fasya)
- Angka rugi di simulasi dan rincian harga sekarang benar-benar merah; sebelumnya tampil hitam. (Zikri)
- Tombol "Simpan harga" tidak lagi keluar dari layar HP kecil saat bersebelahan dengan tombol lain. (Zikri)
- Halaman yang butuh login (`/masuk`, `/app`) tidak lagi memunculkan galat `Date.now()` di mode dev, dan peringatan hydration karena ekstensi browser di `<html>` dibungkam. (Fasya)
- Tombol "Coba demo" tidak lagi berujung error saat Supabase belum disetel. Demo pindah ke `/demo`, terpisah dari area `/app` yang butuh login. (Zikri)

## [0.1.0] - 2026-11-29

Fondasi proyek. (Fasya)

### Ditambahkan
- Project Next.js (App Router) + TypeScript + Tailwind CSS + ESLint.
- Kontrak data bersama di `lib/types.ts`: `Bahan`, `Menu`, `BiayaTetap`, `Kanal`, `Usaha`, `CatatanJualan`, `StatusHarga`. Semua uang dalam rupiah bulat, persen ditulis apa adanya (20 = 20%).
- Mesin hitung `lib/pricing`:
  - HPP per porsi dari resep bahan dan biaya tersembunyi (gas, listrik, tenaga, alat, lainnya).
  - Harga minimal per kanal, dihitung mundur dari komisi, pajak, biaya tetap per transaksi, dan kemasan.
  - Harga saran yang dibulatkan ke atas ke kelipatan Rp500.
  - Cek kesehatan harga: hijau (untung ≥ target), kuning (untung > 0), merah (impas atau rugi).
  - Simulasi promo dengan diskon yang ditanggung penjual.
  - Validasi input: angka negatif, NaN, rupiah berdesimal, komisi + pajak ≥ 100%, dan porsi 0.
- 26 test Vitest untuk semua angka contoh di dokumen rencana dan kasus ujungnya (`npm test`).
