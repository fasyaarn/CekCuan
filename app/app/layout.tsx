import { IkonKeluar, DenganSidebar, KeteranganSamping, kelasSamping } from "@/components/ui";
import { keluar } from "./aksi";

export default function TataLetakApp({ children }: LayoutProps<"/app">) {
  return (
    <DenganSidebar
      dasar="/app"
      bawah={
        <form action={keluar}>
          <button type="submit" aria-label="Keluar" className={kelasSamping()}>
            <KeteranganSamping label="Keluar">
              <IkonKeluar ukuran={22} />
            </KeteranganSamping>
          </button>
        </form>
      }
    >
      {children}
    </DenganSidebar>
  );
}
