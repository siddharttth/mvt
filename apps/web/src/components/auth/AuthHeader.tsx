import Link from "next/link";
import Image from "next/image";

// Same logo and wordmark as the homepage.
export default function AuthHeader({ right }: { right?: React.ReactNode }) {
  return (
    <header className="relative z-20 mx-auto flex max-w-[1560px] items-center justify-between px-6 py-3 md:px-14 md:py-6">
      <Link href="/" className="flex items-center gap-2.5">
        <Image src="/logo/logo-curavia-mark.png" alt="" width={512} height={447} style={{ width: "auto", height: 38 }} priority />
        <span className="font-display text-3xl tracking-tight">Curavia</span>
      </Link>
      <div className="text-sm font-semibold text-navy/75">{right}</div>
    </header>
  );
}
