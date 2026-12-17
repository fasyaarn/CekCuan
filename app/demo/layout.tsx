import { DenganSidebar, IkonPengguna, TautanSamping } from "@/components/ui";

export default function TataLetakDemo({ children }: LayoutProps<"/demo">) {
  return (
    <DenganSidebar dasar="/demo" bawah={<TautanSamping href="/masuk" label="Masuk atau daftar" Ikon={IkonPengguna} />}>
      {children}
    </DenganSidebar>
  );
}
