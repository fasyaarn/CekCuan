import type { MetadataRoute } from "next";

/**
 * Supaya CekCuan bisa dipasang di layar utama HP. Ikon PNG dibuat dari app/icon.svg;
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
    // Latar sama dengan --color-kertas, bilah atas sama dengan --color-nila-tua di globals.css.
    background_color: "#ffffff",
    theme_color: "#0d47a1",
    icons: [
      { src: "/ikon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/ikon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/ikon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
