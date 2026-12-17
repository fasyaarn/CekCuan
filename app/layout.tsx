import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

// Poppins: lisensi OFL, boleh dipakai bebas (aturan lomba: aset berlisensi bebas).
// Huruf bulat dan lebar, mudah dibaca di layar HP dan di bawah sinar matahari.
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "CekCuan",
    template: "%s · CekCuan",
  },
  description:
    "Hitung harga jual per kanal sebelum jualan, supaya usaha kuliner rumahan tidak rugi tanpa sadar.",
};

export const viewport: Viewport = {
  themeColor: "#f3f9fe",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: ekstensi browser suka menambah atribut ke <html>
    // (mis. jd-enabled) sebelum React jalan. Hanya berlaku untuk atribut <html> ini, bukan isinya.
    <html lang="id" className={`${poppins.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
