import type { MetadataRoute } from "next";

/**
 * Supaya CekCuan bisa dipasang di layar utama HP. Ikon PNG dibuat dari public/logo-cekcuan.png (simbol logo resmi);
 * versi maskable latarnya penuh, karena Android memotong sendiri bentuk ikonnya.
 * Sengaja tanpa service worker: tidak ada cache yang bisa menampilkan versi lama.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "CekCuan",
    short_name: "CekCuan",
    description: "Hitung harga jual per kanal sebelum jualan, supaya usaha kuliner rumahan tidak rugi tanpa sadar.",
    lang: "id",
    // Halaman depan, bukan /app: tetap terbuka tanpa login dan tanpa database.
    start_url: "/",
    display: "standalone",
    // Latar dan bilah atas sama dengan --color-meja di globals.css.
    background_color: "#f3f9fe",
    theme_color: "#f3f9fe",
    icons: [
      { src: "/ikon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/ikon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/ikon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
