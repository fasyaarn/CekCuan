import { Suspense } from "react";
import { UbahMenu } from "./ubah-menu";

export const metadata = { title: "Ubah menu" };

// id menu dibuat di browser (localStorage), jadi tidak bisa diprerender.
// UbahMenu membaca id lewat useParams(), yang butuh <Suspense> (aturan Cache Components).
export default function HalamanUbahMenu() {
  return (
    <Suspense fallback={null}>
      <UbahMenu />
    </Suspense>
  );
}
