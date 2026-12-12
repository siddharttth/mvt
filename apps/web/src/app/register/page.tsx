import Link from "next/link";
import { register } from "@/actions/auth";
import { COUNTRIES } from "@/lib/constants";
import { Logo, Field, input, btn, ErrorBanner } from "@/components/ui";

export default async function Register({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <div className="mx-auto max-w-sm px-4 py-16">
      <Logo />
      <h1 className="mt-8 text-3xl font-semibold">Create your account</h1>
      <form action={register} className="mt-6 space-y-4">
        <ErrorBanner msg={error} />
        <Field label="Your name"><input name="name" required className={input} /></Field>
        <Field label="Email"><input name="email" type="email" required className={input} /></Field>
        <Field label="Phone / WhatsApp" hint="Optional, so your coordinator can reach you quickly">
          <input name="phone" className={input} />
        </Field>
        <Field label="Country">
          <select name="country" required className={input} defaultValue="">
            <option value="" disabled>Choose…</option>
            {COUNTRIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </Field>
        <Field label="Password" hint="At least 8 characters"><input name="password" type="password" minLength={8} required className={input} /></Field>
        <button className={`${btn} w-full`}>Create account</button>
      </form>
      <p className="mt-4 text-sm text-muted">
        Already registered? <Link href="/login" className="font-medium text-brand">Sign in</Link>
      </p>
    </div>
  );
}
