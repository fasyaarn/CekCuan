# Rencana Proyek: Harga Aman — Asisten Harga Jual untuk UMKM

Web Application Competition TECHCOMFEST 2027
Sub-Tema 2: Economy & Digital Empowerment (UMKM/Ekonomi Kreatif) · SDG 8: Decent Work and Economic Growth
Tim: **Fasya** & **Zikri** · Disusun 29 November 2026

---

## 1. Info Lomba yang Mengikat

| Hal | Ketentuan |
| --- | --- |
| Pendaftaran Gelombang II | 24 Nov – **17 Des 2026**, Rp85.000/tim |
| Verifikasi berkas | Paling lambat 7 hari setelah kirim → **daftar minggu ini** |
| Batas pengumpulan karya | **18 Des 2026, 23.59 WIB** (target kirim siang hari) |
| Pengumuman finalis | 6 Jan 2027 (Instagram @techcomfest) |
| Konfirmasi finalis | 2–9 Jan 2027 ke narahubung (Abimanyu) |
| Final | 27 Jan 2027, luring di Politeknik Negeri Semarang (10 tim) |
| Anggota tim | Maksimal 3 orang dari instansi yang sama |

**Berkas pendaftaran** (digabung jadi satu PDF `WebApplication-NamaTim.pdf`): KTM, screenshot twibbon tiap anggota, screenshot follow @techcomfest.

**Yang dikumpulkan:** video demo (Google Drive, akses viewer), repo GitHub (monorepo), tautan web yang sudah di-hosting.

**Aturan karya:**
- Orisinal, belum pernah dipublikasikan atau diikutkan lomba sejenis
- Framework bebas (React, Laravel, Tailwind, dll.); **dilarang website builder** (Wix, WordPress)
- **Dilarang template**; ikon, logo, font, dan aset disediakan sendiri
- Dilarang SARA, pornografi, **unsur promosi**, dan pelanggaran hukum
- Boleh pakai AI, tapi harus paham, bisa menjelaskan, dan bertanggung jawab atas keamanan data
- Di final, wajib bisa menunjukkan kode sumber

**Kriteria penilaian penyisihan:**

| Kriteria | Bobot | Fokus tim |
| --- | --- | --- |
| Fungsionalitas & Kinerja Web | 30% | Hosting stabil, fitur inti tanpa bug fatal, cepat, Lighthouse > 90 |
| Kesesuaian Tema & Solusi | 25% | Masalah jelas dalam satu kalimat, angka dampak di dalam aplikasi, etalase sebagai bukti akses pasar |
| Desain UI/UX & Estetika | 25% | Mobile-first, konsisten, alur jelas |
| Demo Video | 20% | Cerita persona 3–4 menit, runtut |

---

## 2. Masalah

Banyak UMKM kuliner rumahan rugi tanpa sadar saat masuk ojol dan marketplace:

1. **HPP tidak lengkap.** Gas, listrik, tenaga sendiri, dan penyusutan alat tidak dihitung.
2. **Harga ikut pesaing**, bukan dari biaya sendiri. Satu studi pengabdian (Unpam) menemukan 75% UMKM belum menghitung HPP secara sistematis dan 70% menentukan harga dari pesaing. *Sebut sebagai temuan satu kegiatan pengabdian, bukan angka nasional.*
3. **Satu harga untuk semua kanal.** Contoh: HPP Rp12.000 + kemasan Rp1.500, dijual Rp17.000 di ojol dengan komisi 20% → diterima Rp13.600 → **untung cuma Rp100/porsi**.
4. **Harga bahan berubah**, harga jual jarang disesuaikan, margin tergerus diam-diam.

**Konteks pendukung:**
- Komisi ojol bisa berupa persen + biaya tetap, dan pernah berubah. GoFood pernah mengubah komisi dari 12% + Rp5.000 menjadi 20% + Rp1.000 per produk (Kontan).
- Agustus 2026: pemerintah berencana mengatur tarif layanan antar makanan online (Bisnis.com). Tarif bisa berubah kapan saja, jadi profil kanal harus bisa diedit.

---

## 3. Posisi Produk

> **"Aplikasi kasir dan akuntansi mencatat apa yang sudah terjadi. Harga Aman membantu UMKM rumahan memutuskan harga sebelum jualan di tiap kanal, supaya tidak rugi tanpa sadar."**

- **Pengguna:** UMKM kuliner rumahan (geprek, seblak, kopi) yang baru atau akan masuk ojol, belum pakai POS, dan mencatat di buku atau tidak mencatat sama sekali.
- **Pertanyaan yang dijawab:** "Sebelum saya pasang harga di GoFood, harga berapa supaya tetap untung?"
- **Bukan POS.** POS adalah sistem kasir: mencatat per transaksi saat terjadi, menerima pembayaran, dan mengeluarkan struk. Harga Aman tidak melakukan ketiganya. Fitur catat jualan hanya rekap harian, dan bot Telegram hanya jalur input. **Jangan pakai kata "POS"** di landing page, video, dan presentasi.

### Perbandingan dengan solusi yang ada

| Aspek | Majoo (POS) | Kledo (akuntansi) | Harga Aman |
| --- | --- | --- | --- |
| Pengguna | Usaha dengan kasir/outlet | Usaha yang butuh pembukuan & stok | Usaha rumahan, pra-POS |
| Harga | Rp249rb–999rb/outlet/bulan | Ada paket gratis; Pro Rp159.900/bulan | Gratis, demo tanpa daftar |
| Resep/bahan baku | Ya | HPP otomatis dari stok | Ya, sederhana per menu |
| Biaya tersembunyi (gas, listrik, tenaga, alat) | Tidak ada panduan | Bisa sebagai beban, tapi bahasanya akuntansi | **Wizard bahasa sehari-hari** |
| Harga beda per kanal | Online vs offline | Harga bertingkat (Elite), bukan per kanal ojol | Per kanal |
| Komisi ojol | Estimasi **setelah** terjual | – | **Harga minimal dihitung mundur sebelum dipasang** |
| Status hijau/kuning/merah | – | – | Ya |
| Simulasi promo | – | – | Ya (Tambahan) |
| Toko online | Web order | – | Etalase + WA |
| Kasir, stok, laba rugi, pajak | Ya | Ya | Tidak (di luar cakupan) |

Pembanding lain: kalkulator margin seller gratis yang sudah menghitung harga jual dari fee%. Kelemahannya, sekali hitung, tanpa HPP lengkap, tanpa pemantauan.

**Diakui jujur:** masalah "satu harga semua kanal" sudah diselesaikan Majoo, tapi hanya untuk penggunanya yang berbayar. Tulis sebagai *belum terjangkau untuk usaha rumahan*, bukan *belum ada yang menyelesaikan*.

**Koreksi dokumen ide awal:** Kledo punya paket gratis, jadi argumennya bukan "mahal", tapi "bahasanya akuntansi dan tidak dibuat untuk keputusan harga".

**Tiga hal yang tidak dijawab Majoo dan Kledo:**
1. **HPP yang jujur**, karena biaya tersembunyi ditanyakan, bukan menunggu diinput
2. **Harga dihitung mundur dari potongan kanal**, sebelum harga dipasang
3. **Peringatan sebelum rugi**, lewat status harga dan simulasi promo

Etalase WA melengkapinya sebagai kanal tanpa komisi.

> Di video: **jangan sebut atau sindir merek pesaing** (larangan unsur promosi). Tampilkan rumus "modal + markup" sebagai cara yang umum dipakai, lalu bandingkan dengan hasil Harga Aman. Nama vendor disimpan untuk proposal dan sesi tanya jawab final.

---

## 4. Alur Aplikasi & Contoh

**Pilih contoh menu → Lengkapi biaya → Harga per kanal → Etalase → Catat jualan → Untung riil**

Contoh dengan ayam geprek:

1. **Contoh menu:** pilih "geprek", struktur biaya awal langsung muncul dan bisa diedit.
2. **Wizard biaya tersembunyi:** "Satu tabung gas untuk berapa porsi?", "Masak berapa jam sehari, mau dihargai berapa?", "Wajan dibeli berapa, awet berapa lama?" → modal bahan Rp10.000 jadi **HPP riil Rp12.000**.
3. **Harga per kanal** (target untung Rp3.000/porsi):

| Kanal | Potongan | Kemasan | Harga minimal |
| --- | --- | --- | --- |
| Offline | – | – | Rp15.000 |
| WA | – | Rp1.500 | Rp16.500 |
| GoFood (contoh 20%) | 20% | Rp1.500 | Rp20.625 → Rp21.000 |

4. **Cek kesehatan harga** kalau semua kanal dipasang Rp17.000:
   - 🟢 Offline: untung Rp5.000 (≥ target)
   - 🟡 GoFood: untung Rp100 (di atas 0, di bawah target)
   - 🔴 Merah: harga tidak menutup biaya (rugi)
5. **Simulator promo:** GoFood Rp21.000 diskon 20% ditanggung penjual → pembeli bayar Rp16.800 → setelah komisi Rp13.440 → **rugi Rp60/porsi**. *(Asumsi: komisi dari harga setelah diskon; cek aturan tiap platform.)*
6. **Catat jualan harian:** "geprek gofood 20 wa 15 offline 10" → untung riil hari itu per kanal, plus saran harga.

---

## 5. Fitur

### Inti (wajib stabil untuk penyisihan)
1. **Harga per kanal + cek kesehatan harga.** Harga minimal dari target untung, status hijau/kuning/merah.
2. **Wizard biaya tersembunyi.** Pertanyaan sehari-hari diubah jadi angka HPP.
3. **Profil kanal yang bisa diedit.** Komisi %, biaya tetap per transaksi, pajak, kemasan. Nilai default hanya contoh.
4. **Kemasan per kanal.** Box, sendok, plastik untuk pesanan online.
5. **Etalase digital + pesan via WA.** Halaman menu publik dengan tombol `wa.me`.
6. **Contoh menu per jenis usaha + mode demo tanpa login.** *Jangan dinamai "template"* supaya tidak terbaca melanggar larangan template.

### Tambahan (urut prioritas, masuk lewat feature flag)
1. **Catat Cepat (web/PWA).** Satu layar: daftar menu × kolom jumlah per kanal → simpan → ringkasan untung riil.
2. **Simulator promo.**
3. **Bot Telegram untuk catat jualan & belanja bahan.** Hanya kalau semua di atas sudah stabil, paling lambat 14 Des. Input utama tetap di web.
4. Ringkasan untung ke WA (tombol `wa.me`), alert margin saat harga bahan naik.

### Ditunda
- Baca nota belanja dengan AI (paling rawan bug, menambah tanggung jawab keamanan data)
- Dashboard pendamping, harga bahan per daerah, benchmark margin anonim (pasca-lomba)

### Sengaja tidak dikerjakan
Kasir per transaksi, pembayaran, struk, stok detail, multi-outlet, laba rugi, pajak, integrasi langsung ke GoFood/GrabFood.

### Bot Telegram: kenapa dan risikonya
- **Kenapa Telegram:** Bot API gratis, sedangkan WhatsApp Business API berbayar.
- **Jawaban kalau juri tanya "kenapa bukan WA":** Telegram dipakai sebagai jalur input cepat tambahan karena API-nya gratis. Input utama tetap di web.
- **Risiko:** banyak UMKM tidak pakai Telegram; juri menilai web app; bot mati saat dicoba bisa menurunkan nilai.

---

## 6. Tech Stack

| Lapisan | Pilihan | Alasan |
| --- | --- | --- |
| Framework | Next.js (App Router) + TypeScript | Frontend + API dalam satu project, otomatis memenuhi syarat monorepo |
| Styling | Tailwind CSS | Disebut eksplisit di rulebook; desain dibuat sendiri |
| Komponen | Buat sendiri / Radix primitives | Template dilarang. **Tanya narahubung soal shadcn/ui** |
| Form & validasi | React Hook Form + Zod | Angka kosong, negatif, komisi ≥ 100% |
| Database & auth | Supabase (Postgres + Auth + RLS) | Gratis; RLS memastikan data usaha hanya bisa dibaca pemiliknya (menjawab T4) |
| Hosting | Vercel | Deploy otomatis dari GitHub |
| PWA | Web manifest + service worker (mis. Serwist) | Bisa dipasang di layar utama HP |
| Bot (opsional) | grammY di `/api/telegram` (webhook) | Tanpa server terpisah |
| Testing | Vitest untuk modul harga | Bagian paling kritis |

**Kenapa tidak Rust/Go:** beban aplikasi ringan (CRUD + aritmetika), juri tidak menilai bahasa backend, dan pilihan itu berarti dua project, dua deploy, serta waktu belajar. Bisa dipertimbangkan pasca-lomba kalau memang ada kebutuhan.

### Struktur repo
```
harga-aman/
├── app/
│   ├── (landing)/            # landing + tombol "Coba Demo"
│   ├── app/                  # menu, biaya, harga per kanal, catat jualan
│   ├── toko/[slug]/          # etalase publik (statis)
│   └── api/telegram/         # webhook bot (Tambahan)
├── lib/
│   ├── types.ts              # kontrak data bersama
│   ├── pricing/              # HPP, harga minimal, status, promo + test
│   ├── demo/                 # data contoh geprek, kopi, seblak
│   └── supabase/
├── supabase/migrations/      # skema + RLS
├── .github/workflows/        # keep-alive Supabase
└── README.md                 # cara jalan + bagian yang dibantu AI
```

### Keputusan teknis kunci
1. **Mesin hitung terpisah dan diuji.**
   `harga minimal = (HPP + kemasan + biaya tetap per transaksi + target untung) ÷ (1 − komisi% − pajak%)`
   Simpan dalam rupiah bulat (integer). Test wajib: kasus geprek (20.625), komisi 0%, komisi 100%, HPP 0.
2. **Mode demo sepenuhnya di browser** (localStorage, data contoh). Tetap jalan walau database bermasalah.
3. **Supabase tetap hidup.** Project gratis dijeda kalau aktivitasnya rendah selama 7 hari. Buat GitHub Actions yang melakukan query ringan setiap 1–2 hari, terutama selama penilaian (18 Des – 6 Jan).

---

## 7. Pembagian Kerja: Fasya & Zikri (per fitur, vibecoding)

Tiap orang memegang fitur **dari ujung ke ujung**: tampilan, logika, dan tabel database fitur itu. Karena dua orang sama-sama vibecoding di satu repo, ada tiga hal yang harus disepakati di awal supaya hasilnya tidak terlihat seperti dua aplikasi berbeda.

### Aturan main vibecoding
1. **Kontrak data dulu (Hari 1–2).** Tulis tipe TypeScript bersama di `lib/types.ts`: `Menu`, `Bahan`, `BiayaTetap`, `Kanal`, `CatatanJualan`. Semua fitur memakai tipe ini, jadi prompt ke AI selalu merujuk ke sana.
2. **Satu file aturan AI di repo** (mis. `CLAUDE.md` / `.cursorrules` / `AGENTS.md`). Isinya stack, struktur folder, warna & komponen dasar, "semua angka rupiah integer", "hitungan harga hanya lewat `lib/pricing`", dan "jangan pakai template". Keduanya memakai file yang sama supaya AI menghasilkan gaya yang seragam.
3. **Satu branch per fitur + saling review PR.** Fasya mereview PR Zikri dan sebaliknya sebelum merge. Ini sekaligus persiapan final: rulebook mewajibkan peserta paham dan bisa menjelaskan kode, termasuk yang dibantu AI.

### Fondasi bersama (Hari 1–3, wajib selesai sebelum fitur)

| Fondasi | PJ |
| --- | --- |
| Repo, Next.js, Supabase, Vercel, env, auth | Fasya |
| `lib/types.ts` (kontrak data) | Fasya, disetujui Zikri |
| **Mesin hitung `lib/pricing` + test** (dipakai hampir semua fitur) | Fasya |
| Design system: warna utama + warna status, tipografi, komponen dasar (tombol, input angka, kartu, badge status), layout mobile | Zikri |
| File aturan AI | Zikri, disetujui Fasya |

### Pembagian fitur

| # | Fitur | Tahap | PJ |
| --- | --- | --- | --- |
| F1 | Landing page + tombol "Coba Demo" | Inti | **Zikri** |
| F2 | Contoh menu per jenis usaha + mode demo tanpa login (localStorage) | Inti | **Zikri** |
| F3 | Kelola menu & bahan (tambah/edit menu, bahan, takaran) | Inti | **Zikri** |
| F4 | Wizard biaya tersembunyi (gas, listrik, tenaga, alat → HPP) | Inti | **Fasya** |
| F5 | Profil kanal yang bisa diedit + kemasan per kanal | Inti | **Fasya** |
| F6 | Harga per kanal + cek kesehatan harga (hijau/kuning/merah) | Inti | **Fasya** |
| F7 | Etalase digital + pesan via WA | Inti | **Zikri** |
| F8 | Catat Cepat (web/PWA) + ringkasan untung riil | Tambahan 1 | **Zikri** |
| F9 | Simulator promo | Tambahan 2 | **Fasya** |
| F10 | Bot Telegram catat jualan (opsional) | Tambahan 3 | **Fasya** |
| – | PWA + optimasi Lighthouse > 90 (lintas fitur) | Polishing | **Zikri** |
| – | Keep-alive Supabase (GitHub Actions) | Polishing | **Fasya** |

Ketergantungan: F6 dan F9 butuh F4 + F5 (sama-sama di Fasya, jadi tidak saling menunggu). F7 dan F8 butuh data dari F3 dan harga dari `lib/pricing`. Selama `lib/pricing` dan F3 belum jadi, Zikri memakai data contoh dari F2.

### Di luar fitur

| Tugas | PJ |
| --- | --- |
| Pendaftaran, berkas PDF, pembayaran, tanya narahubung | Fasya |
| Twibbon & screenshot follow | Masing-masing |
| Data pendukung, angka dampak, copy bahasa awam | Fasya |
| QA / bug bash: masing-masing menguji fitur **milik orang lain** | Bersama |
| Video demo: naskah & narasi | Fasya |
| Video demo: rekam layar & editing | Zikri |

### Jadwal (29 Nov – 18 Des 2026)

**Hari 1–3 · 29 Nov – 1 Des: fondasi**
- [ ] Fasya: daftar + kirim berkas paling lambat **1 Des** (verifikasi ≤ 7 hari)
- [ ] Fasya: tanya narahubung (lihat bagian 9)
- [ ] Fasya: setup repo + Supabase + Vercel, `lib/types.ts`, mulai `lib/pricing` + test
- [ ] Zikri: design system + komponen dasar + file aturan AI
- [ ] Bersama: sepakati alur Menu → Biaya → Harga per Kanal → Etalase → Catat Jualan

**2 – 6 Des: fitur inti gelombang 1**
- [ ] Fasya: selesaikan `lib/pricing`, F4 Wizard biaya, F5 Profil kanal
- [ ] Zikri: F1 Landing, F2 Contoh menu + demo, F3 Kelola menu & bahan

**7 – 12 Des: fitur inti gelombang 2**
- [ ] Fasya: F6 Harga per kanal + status, keep-alive Supabase
- [ ] Zikri: F7 Etalase + WA, sambungkan demo ke `lib/pricing`
- [ ] **12 Des: semua fitur inti bisa dipakai end-to-end di URL hosting**

**13 – 15 Des: tambahan + polishing**
- [ ] Zikri: F8 Catat Cepat + ringkasan untung, PWA, Lighthouse > 90, cek di HP murah
- [ ] Fasya: F9 Simulator promo
- [ ] 14 Des: keputusan F10 bot Telegram, lanjut hanya kalau semua stabil
- [ ] **15 Des: feature freeze**, setelah itu hanya perbaikan bug
- [ ] 15–16 Des: bug bash (input kosong, negatif, komisi 100%, layar kecil)
- [ ] 16–17 Des: rekam & edit video demo
- [ ] 17 Des: cek ulang README, akses viewer Google Drive, repo publik
- [ ] **18 Des siang: submit tiga tautan** (jangan tunggu 23.59)

**Setelah submit**
- [ ] Pantau keep-alive dan hosting sampai 6 Jan
- [ ] 6 Jan: pengumuman finalis → konfirmasi 2–9 Jan
- [ ] Siapkan presentasi final 27 Jan: keduanya harus bisa menjelaskan seluruh kode, termasuk yang dibantu AI

### Struktur video demo (3–4 menit)
1. **Masalah** (30 dtk): persona penjual geprek, jualan Rp17.000 di semua kanal, tidak sadar untung GoFood cuma Rp100
2. **Hitung HPP** (45 dtk): wizard biaya tersembunyi, Rp10.000 jadi Rp12.000
3. **Harga per kanal** (45 dtk): harga minimal + status warna
4. **Promo** (30 dtk): simulasi diskon yang ternyata rugi
5. **Etalase & catat jualan** (45 dtk): halaman menu + WA, catat hasil hari ini, lihat untung riil
6. **Dampak & SDG 8** (15–30 dtk): kalimat posisi produk

---

## 8. Checklist Kepatuhan Rulebook

- [ ] Tidak pakai template UI / admin / landing
- [ ] Semua ikon, logo, font milik sendiri atau berlisensi bebas
- [ ] Tidak ada logo GoFood/Grab/Shopee, cukup nama kanal
- [ ] Data demo memakai UMKM fiktif, tidak mempromosikan usaha nyata
- [ ] Tidak menyebut atau menyindir merek pesaing di video
- [ ] Satu repo (monorepo), README jelas
- [ ] Web bisa diakses publik tanpa login (tombol "Coba Demo")
- [ ] Penjelasan penggunaan data di aplikasi (menjawab T4)
- [ ] Bagian yang dibantu AI dicatat dan dipahami kedua anggota

---

## 9. Pertanyaan untuk Narahubung

1. Apakah component library seperti shadcn/ui atau Radix termasuk "template"?
2. Apakah karya boleh diperbarui antara penyisihan dan final?
3. Apakah menyebut nama platform (GoFood, GrabFood, ShopeeFood) sebagai nama kanal di aplikasi dianggap unsur promosi?

---

## 10. Risiko & Mitigasi

| Risiko | Mitigasi |
| --- | --- |
| Waktu tidak cukup | Fitur inti dulu, feature flag untuk tambahan, feature freeze 15 Des |
| Angka hitungan salah | Mesin hitung terpisah + test, integer rupiah |
| Supabase dijeda saat penilaian | Keep-alive GitHub Actions + demo tanpa database |
| Dianggap "cuma kalkulator" / "mirip POS" | Kalimat posisi, catat jualan → untung riil, kualitas teknis (test, RLS, PWA, Lighthouse) |
| Klaim keunikan dipatahkan juri | Akui fitur Majoo, tekankan pengguna pra-POS dan hitung mundur sebelum pasang harga |
| Bot Telegram gagal | Opsional, bukan input utama |
| Tidak bisa menjelaskan kode di final | Saling review PR, catat bagian yang dibantu AI |
| Hasil vibecoding dua orang tidak seragam / bentrok | Kontrak data `lib/types.ts`, satu file aturan AI, branch per fitur, hitungan hanya lewat `lib/pricing` |

---

## Sumber

- Rulebook Web Application TECHCOMFEST 2027
- Ringkasan Ide Web App Harga Aman UMKM (29 Nov 2026)
- Majoo — halaman harga & fitur: https://majoo.id/harga/detail
- Majoo — panduan Harga Ojek Online: https://majoo.id/panduan-pengguna/detail/35
- Majoo — artikel harga menu food delivery: https://majoo.id/blog/detail/bagaimana-menetapkan-harga-menu-pada-food-order-delivery
- Paket Kledo: https://quasa.io/id/media/jurnal-atau-kledo-selisih-harga-besar-tetapi-gudang-bisa-membalik-pilihan · https://www.hashmicro.com/id/blog/aplikasi-kledo/
- Komisi GoFood: https://insight.kontan.co.id/news/komisi-platorm-antar-makanan-naik-pemerintah-berencana-mengatur-besaran
- Rencana aturan tarif ojol (Agustus 2026): https://teknologi.bisnis.com/read/20260829/84/1999696/konsumen-was-was-aturan-tarif-pesan-antar-makanan-kerek-harga-gofood-grabfood
- Kalkulator margin seller: https://kiakrikil.com/cara-menggunakan-tool-kia-margin-calculator/
- Supabase project pausing: https://supabase.com/docs/guides/platform/free-project-pausing
- Studi HPP UMKM — Jurnal Loyalitas Sosial, Unpam: https://openjournal.unpam.ac.id/index.php/JLS/article/download/62640/30402/164434
