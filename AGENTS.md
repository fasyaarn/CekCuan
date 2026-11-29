<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Aturan Proyek Harga Aman

Dipakai oleh Fasya dan Zikri (dan AI masing-masing). Kalau aturan di sini mau diubah, sepakati berdua dulu.

> Aturan stack, desain, dan gaya kode akan ditambahkan Zikri di bagian terpisah.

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
