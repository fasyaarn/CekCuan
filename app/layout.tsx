import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

// Plus Jakarta Sans: lisensi OFL, boleh dipakai bebas (aturan lomba: aset berlisensi bebas).
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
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
  themeColor: "#f4f5f1",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: ekstensi browser suka menambah atribut ke <html>
    // (mis. jd-enabled) sebelum React jalan. Hanya berlaku untuk atribut <html> ini, bukan isinya.
    <html lang="id" className={`${jakarta.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
