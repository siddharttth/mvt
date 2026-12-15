import Shell from "@/components/Shell";
import { requireRole } from "@/lib/auth";

export const metadata = { robots: { index: false, follow: false } };

export default async function HospitalLayout({ children }: { children: React.ReactNode }) {
  const user = await requireRole("HOSPITAL");
  return <Shell user={user} home="/hospital" links={[["/hospital", "Case requests"]]}>{children}</Shell>;
}
