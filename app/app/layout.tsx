import { DenganSidebar } from "@/components/ui";

export default function TataLetakApp({ children }: LayoutProps<"/app">) {
  return (
    <DenganSidebar dasar="/app" akun>
      {children}
    </DenganSidebar>
  );
}
