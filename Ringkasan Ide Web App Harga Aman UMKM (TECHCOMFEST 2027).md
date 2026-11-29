# Ringkasan Ide: Web App Harga Aman UMKM (TECHCOMFEST 2027)

Nov 29, 2026 · @fasya

## Fokus Masalah

Banyak UMKM rugi tanpa sadar saat masuk pasar digital. HPP tidak dihitung lengkap, dan harga jual dipukul rata di semua kanal padahal ojol dan marketplace memotong komisi.

Ide ini disiapkan untuk Web Application Competition TECHCOMFEST 2027, Sub-Tema 2: Economy & Digital Empowerment (UMKM/Ekonomi Kreatif), SDG 8: Decent Work and Economic Growth.

### Masalah utama

- **HPP tidak lengkap.** Biaya tenaga kerja keluarga, listrik, gas, dan penyusutan alat sering tidak dihitung, jadi biaya riil lebih tinggi dari perkiraan.
- **Harga ikut pesaing.** Satu studi pengabdian menemukan 75% UMKM belum menghitung HPP secara sistematis, 80% masih mencampur uang pribadi dan usaha, dan 70% menentukan harga dari harga pesaing.
- **Satu harga untuk semua kanal.** Ilustrasi dengan komisi 20%: HPP Rp 12.000 ditambah kemasan online Rp 1.500, dijual Rp 17.000 di ojol. Setelah komisi tersisa Rp 13.600, jadi untungnya hanya Rp 100 per porsi.
- **Harga bahan naik-turun.** Harga jual jarang disesuaikan, sehingga margin tergerus diam-diam.

### Celah dari solusi yang sudah ada

| Jenis solusi | Contoh | Kekurangan untuk UMKM kecil |
| --- | --- | --- |
| Software akuntansi lengkap | Kledo | Rp 159.900–399.900 per bulan; fitur manufaktur dan konversi satuan baru ada di paket Elite ke atas; terlalu kompleks untuk usaha rumahan |
| Kalkulator HPP gratis | Accurate, Majoo | Sekali hitung; tidak memantau perubahan harga bahan; tidak membedakan harga per kanal |
| Aplikasi hasil penelitian | Kalkulator HPP full costing berbasis web | Fokus ke rumus HPP, bukan ke keputusan harga jual di tiap kanal digital |

**Posisi produk:** bukan aplikasi akuntansi atau kalkulator HPP, melainkan asisten harga jual yang membuat UMKM berani dan tetap untung saat masuk pasar digital.

## Analisis SWOT

Kekuatan utamanya fokus pada masalah yang jarang digarap (harga per kanal). Kelemahan terbesarnya belum ada data dan pengguna. Kode di tiap poin dipakai lagi di bagian fitur.

### Strengths (Kekuatan)

- **S1** Fokus ke masalah spesifik yang jarang digarap: harga aman per kanal jualan.
- **S2** Bahasa awam dan wizard biaya tersembunyi, cocok untuk pelaku dengan literasi keuangan rendah.
- **S3** Berbasis web, gratis di level dasar, ringan di HP murah.
- **S4** Tim punya kompetensi data dan NLP untuk fitur seperti baca nota dan analitik.

### Weaknesses (Kelemahan)

- **W1** Belum ada pengguna dan data (cold start).
- **W2** Tarif komisi platform berubah-ubah dan bisa beda per merchant; aplikasi tidak bisa memastikannya otomatis.
- **W3** Fungsi hitung HPP mudah ditiru.
- **W4** Waktu dan SDM lomba terbatas; fitur berbasis AI rawan bug.

### Opportunities (Peluang)

- **O1** Makin banyak UMKM kuliner jualan lewat ojol dan marketplace (perlu data pendukung untuk proposal).
- **O2** Dinas, inkubator, bank, dan kampus (pengabdian masyarakat) butuh alat untuk memantau UMKM binaan.
- **O3** Data harga bahan dan margin dari banyak pengguna bisa jadi aset (benchmark per daerah).
- **O4** WhatsApp sudah jadi kanal komunikasi utama UMKM.

### Threats (Ancaman)

- **T1** Software akuntansi dan POS besar bisa menambah fitur serupa.
- **T2** User berhenti setelah sekali pakai karena malas mencatat.
- **T3** Ketergantungan pada API pihak ketiga (AI vision, WhatsApp) yang bisa gagal atau berbayar.
- **T4** UMKM ragu memasukkan data usaha karena soal kepercayaan.

## Fitur yang Menjawab SWOT

Fitur inti memaksimalkan S1–S2 dan menjawab tema akses pasar (O1). Fitur lanjutan menutup W1 dan T2, yaitu cold start dan user yang berhenti setelah sekali pakai.

| Fitur | Fungsi singkat | Menjawab | Tahap |
| --- | --- | --- | --- |
| Harga per kanal + cek kesehatan harga | Harga minimal per kanal dari target untung; harga saat ini diberi status hijau, kuning, atau merah | S1, O1, T1 | Inti |
| Wizard biaya tersembunyi | Pertanyaan sehari-hari (gas, listrik, tenaga sendiri, alat) diubah jadi angka HPP | S2, T2 | Inti |
| Profil kanal yang bisa diedit | Komisi, biaya per transaksi, pajak, dan kemasan per kanal; nilai default bisa diubah user | W2 | Inti |
| Kemasan per kanal. | Biaya box, sendok, plastik untuk pesanan online dihitung terpisah | S1 | Inti |
| Etalase digital + pesan via WA | Halaman menu publik dengan link `wa.me`; kanal tanpa komisi | O1, O4 | Inti |
| Onboarding + template per jenis usaha | Menu dan struktur biaya awal (geprek, kopi, seblak); bisa langsung coba tanpa daftar | W1, T2, T4 | Inti |
| Simulator promo | Untung per porsi setelah diskon, voucher, atau subsidi ongkir | S1, O1 | Tambahan |
| Ringkasan ke WA | Laporan untung dan menu berisiko, dikirim lewat tombol `wa.me` tanpa API berbayar | O4, T2, T3 | Tambahan |
| Baca nota belanja dengan AI | Foto nota jadi update harga bahan, selalu lewat layar konfirmasi dan ada input manual | S4, T2, T3 | Tambahan |
| Alert margin | Harga bahan naik, menu yang jadi merah langsung ditandai | S1, T2 | Tambahan |
| Dashboard pendamping | Mentor melihat status harga UMKM binaan lewat kode undangan | O2, T1 | Pasca-lomba / jika sempat |
| Harga bahan per daerah | Rata-rata harga dari input pengguna; diberi label "data simulasi" selama data masih sedikit | O3, W1, W3 | Pasca-lomba |
| Benchmark margin anonim | Perbandingan margin dengan usaha sejenis di daerah yang sama | O3, W3 | Pasca-lomba |

Untuk T4 (kepercayaan), semua tahap memakai bahasa yang jelas soal penggunaan data, mode demo tanpa akun, dan data usaha yang tidak dibagikan tanpa izin.

## Prioritas untuk Babak Penyisihan

Di penyisihan, 75% nilai ada di aplikasi yang berjalan, UI/UX, dan video demo. Jadi fitur Inti dibuat stabil dulu, baru fitur Tambahan masuk lewat feature flag.

| Kriteria | Bobot | Fokus tim |
| --- | --- | --- |
| Fungsionalitas & Kinerja Web | 30% | Hosting stabil; tombol "Coba Demo" tanpa login; validasi input angka (kosong, negatif, komisi 100%); target Lighthouse di atas 90 |
| Kesesuaian Tema & Solusi | 25% | Satu kalimat masalah di landing page; angka dampak di dalam aplikasi; etalase digital sebagai bukti akses pasar |
| Desain UI/UX & Estetika | 25% | Mobile-first; satu warna utama dan warna status; alur Menu → Biaya → Harga per Kanal → Etalase |
| Kelengkapan & Kualitas Demo Video | 20% | Cerita persona 3–4 menit: masalah, hitung HPP, harga kanal, promo, etalase, SDG 8 |

**Pertanyaan terbuka:** deadline penyisihan dan jumlah anggota tim, untuk menentukan berapa fitur Tambahan yang realistis.

## Sumber

- [Perbandingan software akuntansi — Kledo](https://kledo.com/perbandingan-software-akuntansi/)
- [Program pendampingan HPP UMKM — Jurnal Loyalitas Sosial, Unpam](https://openjournal.unpam.ac.id/index.php/JLS/article/download/62640/30402/164434)
- [Biaya yang belum dihitung UMKM — Jurnal Loyalitas Sosial, Unpam](https://openjournal.unpam.ac.id/index.php/JLS/article/download/62640/30400?inline=1)
- [Kalkulator HPP gratis — Accurate](https://accurate.id/akuntansi/kalkulator-hpp-gratis/)
- [Aplikasi kalkulator HPP full costing — Jurnal Digital Teknologi Informasi](https://jurnal.um-palembang.ac.id/index.php/digital/article/view/7167)
- Kriteria penilaian dan sub-tema: guidebook TECHCOMFEST 2027 (dari tim)
