import { AplikasiDemo } from "./aplikasi-demo";

export const metadata = { title: "Demo" };

// Demo hidup di /demo, bukan /app: tanpa login, data di localStorage, tidak lewat proxy.ts.
// Semua isinya dibaca dari browser, jadi seluruh layar adalah komponen client.
export default function HalamanDemo() {
  return <AplikasiDemo />;
}
