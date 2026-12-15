import Shell from "@/components/Shell";
import { requireRole } from "@/lib/auth";

export const metadata = { robots: { index: false, follow: false } };

export default async function ConsoleLayout({ children }: { children: React.ReactNode }) {
  const user = await requireRole("COORDINATOR");
  return (
    <Shell user={user} home="/console" wide links={[["/console", "Pipeline"], ["/console/vendors", "Vendors"], ["/hospitals", "Hospitals"]]}>
      {children}
    </Shell>
  );
}
