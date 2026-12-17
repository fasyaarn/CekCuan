---
name: CekCuan
description: Hitung harga jual dan untung per porsi untuk UMKM kuliner rumahan, dibaca sekilas di dapur atau di bawah matahari.
colors:
  meja: "#f3f9fe"
  kertas: "#ffffff"
  tinta: "#0b2545"
  tinta-redup: "#42607f"
  garis: "#cde7fa"
  garis-tegas: "#6fb6e6"
  langit: "#8ed1fc"
  langit-tua: "#1767a8"
  langit-muda: "#e3f3fe"
  hijau: "#17703f"
  hijau-muda: "#def3e6"
  kuning: "#7d5000"
  kuning-terang: "#e9a520"
  kuning-muda: "#fdf0d2"
  merah: "#b22a20"
  merah-muda: "#fce4e0"
typography:
  angka-utama:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.025em"
    fontFeature: "tnum"
  angka-utama-hp:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.025em"
    fontFeature: "tnum"
  judul-depan:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  judul-halaman:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  judul-kartu:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.375
  isi:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.43
rounded:
  kontrol: "0.875rem"
  kartu: "1.5rem"
  bingkai: "2rem"
  penuh: "9999px"
spacing:
  celah-hp: "16px"
  celah-desktop: "24px"
  isi-kartu-hp: "16px"
  isi-kartu: "24px"
  sentuh-min: "44px"
components:
  tombol-utama:
    backgroundColor: "{colors.langit}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.penuh}"
    height: "52px"
    padding: "0 24px"
  tombol-kedua:
    backgroundColor: "{colors.kertas}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.penuh}"
    height: "52px"
    padding: "0 24px"
  tombol-kedua-hover:
    backgroundColor: "{colors.langit-muda}"
  tombol-hantu:
    textColor: "{colors.langit-tua}"
    rounded: "{rounded.penuh}"
  tombol-tinta:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.kertas}"
    rounded: "{rounded.penuh}"
    height: "52px"
  tombol-bahaya:
    backgroundColor: "{colors.merah-muda}"
    textColor: "{colors.merah}"
    rounded: "{rounded.penuh}"
  kartu:
    backgroundColor: "{colors.kertas}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.kartu}"
    padding: "24px"
  bidang-untung:
    backgroundColor: "{colors.langit}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.kartu}"
    padding: "28px"
  input:
    backgroundColor: "{colors.kertas}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.kontrol}"
    height: "52px"
  tab-aktif:
    backgroundColor: "{colors.langit}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.penuh}"
  tombol-catat:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.kertas}"
    rounded: "{rounded.penuh}"
    size: "56px"
  cap-status-aman:
    backgroundColor: "{colors.hijau-muda}"
    textColor: "{colors.hijau}"
    rounded: "{rounded.penuh}"
    height: "32px"
  cap-status-tipis:
    backgroundColor: "{colors.kuning-muda}"
    textColor: "{colors.kuning}"
    rounded: "{rounded.penuh}"
    height: "32px"
  cap-status-rugi:
    backgroundColor: "{colors.merah-muda}"
    textColor: "{colors.merah}"
    rounded: "{rounded.penuh}"
    height: "32px"
---

# Design System: CekCuan

## Overview

**Creative North Star: "Buku tulis warung"**

CekCuan terasa seperti buku catatan yang biasa dipegang pemilik warung: kertas putih bergaris di atas meja, ditulis pulpen biru tua, dengan satu coretan stabilo biru langit untuk angka yang paling penting. Penggunanya pemilik usaha kuliner rumahan yang membuka aplikasi sebentar di dapur, sering di HP, kadang di luar ruangan. Karena itu tiap layar harus bisa dipahami dalam sekali lirik: angka dulu, kata belakangan.

Kepadatannya rendah dan tenang. Kartu tidak diisi kalimat penjelas; yang tampil hanya judul, angka, nama, dan pesan galat. Penjelasan disimpan untuk pembaca layar. Warna dipakai hemat: biru untuk aksi dan sorotan, hijau/kuning/merah hanya untuk makna baik atau buruk.

Yang ditolak: gradasi, mode gelap, ikon dari pustaka, UI kit atau template, teks putih di atas biru pastel, dan kartu yang isinya hanya kabar "semua aman".

**Key Characteristics:**
- Kertas putih bergaris tepi 2px di atas latar biru sangat pucat
- Satu bidang biru pastel per layar untuk angka terpenting
- Pemisah baris berupa garis putus-putus, seperti nota
- Angka besar tabular, teks sedikit
- Ikon duotone buatan sendiri
- Status berbentuk cap stempel: warna + ikon + kata

## Colors

Palet biru langit yang lembut dengan tinta biru tua, dipilih supaya tetap terbaca di bawah sinar matahari.

### Primary
- **Biru langit stabilo** (#8ed1fc): tombol utama, tab aktif, dan bidang angka utama Beranda. Teks di atasnya selalu tinta (kontras 9,4:1), tidak pernah putih.
- **Biru langit tua** (#1767a8): tautan, tombol hantu, batang grafik, dan teks yang perlu menonjol. Kontras 5,9:1 di atas putih.
- **Biru langit muda** (#e3f3fe): sorotan lembut (hover baris, baris donat yang dipilih), isi ikon duotone, dan latar ubin ikon kartu.

### Neutral
- **Meja** (#f3f9fe): latar halaman.
- **Kertas** (#ffffff): kartu, isi input, tab bawah, lembar nota.
- **Tinta pulpen** (#0b2545): teks utama, batang grafik tertinggi, potongan pada batang harga, tombol Catat di HP. Kontras 15:1 di atas putih.
- **Tinta redup** (#42607f): teks pendukung dan label. Di atas bidang biru pastel diganti #1d3f63 supaya tetap terbaca.
- **Garis buku** (#cde7fa): tepi kartu, pemisah baris putus-putus, garis tab bawah.
- **Garis tegas** (#6fb6e6): tepi input, tepi tombol kedua, sumbu grafik, bagian modal pada batang harga.

### Status
- **Hijau** (#17703f / muda #def3e6): harga aman, untung naik.
- **Kuning** (#7d5000 / terang #e9a520 / muda #fdf0d2): harga tipis. Kuning terang hanya untuk isian grafik, bukan teks.
- **Merah** (#b22a20 / muda #fce4e0): harga rugi, untung turun, galat.

### Named Rules
**Aturan stabilo.** Biru pastel menandai satu hal terpenting per layar. Kalau semuanya distabilo, tidak ada yang menonjol.

**Aturan tinta di atas langit.** Teks dan ikon di atas biru pastel selalu tinta. Grafik dan garis tipis memakai langit tua atau tinta, karena pastel terlalu pucat di atas putih.

**Aturan makna warna.** Hijau, kuning, dan merah hanya untuk baik atau buruk: status harga, untung naik atau turun, rugi, galat. Aksi tidak pernah hijau.

## Typography

**Font:** Poppins (fallback ui-sans-serif, system-ui), bobot 400–700. Satu keluarga saja.

**Character:** Geometris dan ramah, angkanya lebar dan jelas. Semua angka memakai `tabular-nums` supaya kolom uang sejajar.

### Hierarchy
- **Angka utama** (700, 2.75rem di HP sampai 3.75rem, tracking rapat): satu angka untung di bidang biru Beranda.
- **Judul depan** (700, 2.5rem di HP, lebih besar di layar lebar): judul utama halaman depan dan panel Masuk.
- **Judul halaman** (700, 1.5rem di HP / 1.875rem, text-balance): kepala tiap layar.
- **Angka sedang** (700, 1.5rem): angka penting di dalam kartu, lewat `<Rupiah ukuran="sedang">`.
- **Judul kartu** (600, 1.125rem): satu per kartu.
- **Isi** (400, 1rem, minimal): teks isi tidak pernah di bawah 16px.
- **Label** (500–600, 0.875rem): label angka pendukung, nama kanal, cap status.

### Named Rules
**Aturan Rp kecil.** "Rp" selalu lebih kecil dan redup dari angkanya; angkanya yang dibaca. Semua uang lewat komponen `Rupiah`.

## Layout

Mobile-first untuk layar 360–400px, target sentuh minimal 44px (tombol 52px). Wadah halaman `max-w-md` di HP. Layar berisi banyak data memakai `lebar`, melebar sampai `max-w-7xl` di desktop. Form pendek tetap sempit.

Jarak antar kartu 16px di HP dan 24px mulai md. Isi kartu 16px di HP dan 24px mulai sm.

Di desktop (lg ke atas), tiap baris rata kiri-kanan tanpa kolom kosong. Contohnya Beranda:
- bidang untung selebar penuh;
- harga yang perlu dinaikkan selebar penuh, isinya berjajar tiga;
- grafik (2/3) bersebelahan dengan donat (1/3), sama tinggi;
- untung per kanal dan per menu dua kolom, sama tinggi.

Navigasi:
- **HP dan tablet:** tab bawah putih berisi Beranda, Harga, Catat (bulat di tengah), Simulasi, dan Usaha. Akun ada di ikon bulat kanan atas Beranda.
- **Desktop:** bingkai biru pastel berisi sidebar ikon dan panel meja (radius 2rem). Akun ada di bawah sidebar.

## Elevation & Depth

Sistemnya datar. Kedalaman datang dari kertas di atas meja: tepi 2px dan beda tipis antara putih dan biru pucat. Bayangan dipakai sedikit, hanya untuk hal yang benar-benar melayang atau bisa ditekan.

### Shadow Vocabulary
- **Tombol utama** (`0 6px 16px -8px rgb(23 103 168 / 0.45)`): memberi kesan bisa ditekan.
- **Tombol Catat bulat** (`0 8px 18px -8px rgb(11 37 69 / 0.7)`): menonjol di atas tab bawah.
- **Item sidebar aktif** (`0 6px 14px -8px rgb(11 37 69 / 0.6)`): kertas yang terangkat dari bingkai biru.
- **Keterangan melayang** (`0 8px 20px -6px rgb(11 37 69 / 0.35)`): tooltip sidebar dan grafik.

### Named Rules
**Aturan kertas datar.** Kartu tidak memakai bayangan; tepinya yang memisahkan. Bayangan hanya untuk yang melayang atau bisa ditekan.

## Shapes

Makin besar wadahnya, makin besar radiusnya:
- **Kontrol** (0.875rem): input, baris daftar, chip angka.
- **Kartu** (1.5rem): kartu dan bidang untung.
- **Bingkai** (2rem): panel desktop di dalam sidebar.
- **Penuh**: tombol, cap status, tab aktif, tombol Catat.

Tepi selalu 2px. Pemisah baris di dalam kartu berupa garis putus-putus 2px (`divide-y-2 divide-dashed divide-garis`). Batang grafik rata di sumbu dan melengkung di ujung yang jauh dari sumbu.

## Components

### Tombol
- **Utama:** biru pastel, teks tinta, bentuk pil setinggi 52px. Satu per layar.
- **Kedua:** kertas dengan tepi garis tegas; hover biru langit muda.
- **Hantu:** teks langit tua tanpa tepi, untuk aksi kecil seperti "Ubah".
- **Tinta:** biru tua, teks putih. Hanya di atas bidang biru pastel.
- **Bahaya:** merah muda dengan teks merah, untuk hapus.
- **Ukuran kecil:** 44px, untuk kepala kartu.

### Kartu
Kertas putih, tepi 2px garis, radius kartu. Berisi judul, ikon duotone opsional di ubin biru muda 44px, aksi kecil di kanan kepala, lalu isi. Keterangan hanya untuk pembaca layar, kecuali kartu tanpa isi atau `keteranganTampil`.

### Bidang untung
Bidang biru pastel tanpa tepi, isinya:
- judul dengan ikon;
- angka besar, dengan cap panah naik (hijau) atau turun (merah) di sebelahnya;
- cap status harga dan untung tambahan;
- tiga angka pendukung (Uang masuk, Porsi, Untung/porsi), dipisah garis putus-putus.

Saat rugi, bidangnya berganti kertas bertepi merah.

### Input
Setinggi 52px, tepi 2px garis tegas, radius kontrol. Hover biru langit; fokus langit tua dengan cincin 4px. Saat galat, tepinya merah dan pesan galat menjelaskan cara memperbaikinya. Semua angka lewat `InputAngka`.

### Cap status
Pil setinggi 32px dengan tepi 2px warna status 50%, latar muda, berisi ikon dan kata (Aman / Tipis / Rugi). Status tidak pernah ditandai dengan warna saja.

### Navigasi
- **Tab aktif:** pil biru pastel di belakang ikon, label tebal.
- **Tombol Catat di HP:** lingkaran tinta 56px dengan cincin kertas, naik 24px di atas garis tab.
- **Sidebar desktop:** ikon dalam kotak 48px. Yang aktif berupa kertas dengan bayangan, dan namanya muncul sebagai keterangan tinta saat disorot.

### Grafik
- **Batang:** langit tua; yang tertinggi tinta; rugi merah di bawah sumbu.
- **Donat:** bisa disorot atau diketuk. Tengahnya menampilkan nama, nilai, dan persen bagian itu, bagian lain memudar, dan baris yang sama di daftar ikut disorot.

### Ikon
Duotone buatan sendiri di `components/ui/ikon.tsx`: garis `currentColor` 2px dan isian `--ikon-isi` (biru langit muda; kertas di atas biru pastel).

## Do's and Don'ts

**Do**
- Tampilkan angka, bukan kalimat. Pecah ringkasan jadi label pendek + angka.
- Pakai `Rupiah` untuk semua uang, `tabular-nums` untuk semua angka.
- Taruh kabar "semua aman" sebagai cap kecil di bidang angka utama.
- Cek tiap layar di 375px dan 1280px; di desktop jangan sisakan kolom kosong.
- Tulis dengan bahasa sehari-hari, sapaan "kamu", kapital hanya di awal kalimat.

**Don't**
- Jangan pakai teks putih di atas biru pastel.
- Jangan pakai gradasi, mode gelap, ikon dari pustaka, atau UI kit.
- Jangan pakai hijau untuk aksi, atau merah untuk hal yang tidak buruk.
- Jangan tulis hex langsung di komponen; pakai kelas token.
- Jangan membuat kartu yang hanya berisi kabar baik tanpa angka.
- Jangan pakai kata "POS" atau "template" di teks aplikasi.
