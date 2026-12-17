# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Pemilik UMKM kuliner rumahan (mis. ayam geprek, kedai kopi, seblak) yang jualan langsung, lewat WhatsApp, dan di ojol. Sering membuka aplikasi dari HP, di sela memasak atau melayani. Belum memakai aplikasi kasir dan umumnya belum menghitung HPP secara sistematis.

Audiens kedua: juri Web Application Competition TECHCOMFEST 2027, yang kemungkinan besar masuk lewat mode demo.

## Product Purpose

Membantu menentukan harga jual minimal per kanal **sebelum** harga dipasang, supaya penjual tidak rugi tanpa sadar karena komisi, kemasan, dan biaya tersembunyi (gas, listrik, tenaga, alat). Berhasil bila penjual tahu harga mana yang Aman, Tipis, atau Rugi, dan berapa harga yang perlu dipasang.

## Positioning

Hitung mundur dari potongan tiap kanal, untuk penjual yang belum memakai kasir. CekCuan bukan aplikasi kasir: tidak ada transaksi satu per satu, pembayaran, stok, atau struk.

## Operating Context

- Alur: menu dan bahan → biaya tersembunyi → kanal jualan → harga per kanal → catat jualan harian → rekapan Beranda → simulasi promo dan bahan naik.
- Etalase publik di `/toko/[slug]` dengan pesanan lewat WhatsApp.
- Mode demo tanpa login di `/demo`, data di browser.
- Input jualan hanya lewat web (bot Telegram dibatalkan 17 Des 2026).

## Capabilities and Constraints

- Next.js 16, React 19, Tailwind 4, Supabase. Semua hitungan harga lewat `lib/pricing`; uang dalam rupiah bulat.
- Aturan lomba: tanpa template atau UI kit; ikon, logo, dan aset dibuat sendiri; font berlisensi bebas; tanpa unsur promosi.
- Kriteria penilaian: fungsionalitas & kinerja 30%, kesesuaian tema 25%, desain UI/UX 25%, video demo 20%.
- Batas kumpul karya 18 Des 2026 23.59 WIB; final 27 Jan 2027.
- Aturan desain di `AGENTS.md` berlaku untuk dua orang (Fasya dan Zikri); perubahannya perlu disepakati berdua.

## Brand Commitments

- Nama CekCuan, logo label harga dengan centang (`components/logo.tsx`, `app/icon.svg`).
- Bahasa Indonesia sehari-hari, sapaan "kamu", huruf kapital hanya di awal kalimat. Tidak memakai kata "POS" atau "template".
- Hijau/kuning/merah khusus untuk status harga Aman/Tipis/Rugi, selalu disertai ikon dan kata.

## Evidence on Hand

- Usaha contoh fiktif: ayam geprek, kedai kopi, seblak (`lib/demo`). Tidak ada testimoni atau pengguna nyata; jangan mengarang.

## Product Principles

1. Angka yang menentukan keputusan tampil lebih dulu dan paling besar.
2. Status harga tidak pernah hanya bergantung pada warna.
3. Satu tindakan utama per layar, bisa dipakai satu tangan di HP.
4. Bahasa warung, bukan bahasa akuntansi.

## Accessibility & Inclusion

Teks isi minimal 16px, target sentuh minimal 44px, kontras cukup untuk dibaca di luar ruangan, `prefers-reduced-motion` dihormati.
