import Link from "next/link";
import { logout } from "@/actions/auth";
import { Logo } from "./ui";

export default function Shell({
  user,
  home,
  links,
  children,
  wide,
}: {
  user: { name: string; role: string };
  home: string;
  links: [string, string][];
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <div className="min-h-screen">
      <header className="border-b border-line bg-card">
        <div className="mx-auto flex max-w-6xl items-center gap-6 px-4 py-3">
          <Logo href={home} />
          <nav className="flex flex-1 gap-4 text-sm font-medium text-muted">
            {links.map(([href, label]) => (
              <Link key={href} href={href} className="hover:text-ink">
                {label}
              </Link>
            ))}
          </nav>
          <span className="hidden text-sm text-muted sm:block">
            {user.name} · <span className="capitalize">{user.role.toLowerCase()}</span>
          </span>
          <form action={logout}>
            <button className="text-sm font-medium text-brand hover:underline">Sign out</button>
          </form>
        </div>
      </header>
      <main className={`mx-auto px-4 py-8 ${wide ? "max-w-[96rem]" : "max-w-6xl"}`}>{children}</main>
    </div>
  );
}
