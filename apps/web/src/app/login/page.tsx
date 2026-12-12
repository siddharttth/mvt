import Link from "next/link";
import { login } from "@/actions/auth";
import { Logo, Field, input, btn, ErrorBanner } from "@/components/ui";

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <div className="mx-auto max-w-sm px-4 py-16">
      <Logo />
      <h1 className="mt-8 text-3xl font-semibold">Welcome back</h1>
      <form action={login} className="mt-6 space-y-4">
        <ErrorBanner msg={error} />
        <Field label="Email"><input name="email" type="email" required className={input} /></Field>
        <Field label="Password"><input name="password" type="password" required className={input} /></Field>
        <button className={`${btn} w-full`}>Sign in</button>
      </form>
      <p className="mt-4 text-sm text-muted">
        New here? <Link href="/register" className="font-medium text-brand">Create an account</Link>
      </p>
      {process.env.NODE_ENV !== "production" && (
        <div className="mt-8 rounded-lg bg-saffron-soft p-3 text-xs text-[#6b3d08]">
          <p className="font-semibold">Demo accounts (password: curavia123)</p>
          <p>patient@curavia.test · coordinator@curavia.test · hospital@curavia.test</p>
        </div>
      )}
    </div>
  );
}
