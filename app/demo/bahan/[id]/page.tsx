import { Suspense } from "react";
import { UbahBahan } from "./ubah-bahan";

export const metadata = { title: "Ubah bahan" };

// Sama dengan halaman menu: id dari localStorage, dibaca lewat useParams() di dalam <Suspense>.
export default function HalamanUbahBahan() {
  return (
    <Suspense fallback={null}>
      <UbahBahan />
    </Suspense>
  );
}
