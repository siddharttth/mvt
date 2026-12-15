import Shell from "@/components/Shell";
import { requireRole } from "@/lib/auth";

export const metadata = { robots: { index: false, follow: false } };

export default async function PatientLayout({ children }: { children: React.ReactNode }) {
  const user = await requireRole("PATIENT");
  return (
    <Shell user={user} home="/app" links={[["/app", "My cases"], ["/hospitals", "Hospitals"]]}>
      {children}
    </Shell>
  );
}
