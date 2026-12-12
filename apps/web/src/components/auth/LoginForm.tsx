"use client";

import Link from "next/link";
import { useActionState, useEffect, useState } from "react";
import { login } from "@/actions/auth";
import AuthHeader from "./AuthHeader";
import CoordinatorPortrait from "./CoordinatorPortrait";
import Lines from "./Lines";
import { useCoordinator } from "./useCoordinator";
import { focusOnDesktop, useKeyboardAware } from "./useKeyboardAware";

const DEMO = [
  ["Patient", "patient@curavia.test"],
  ["Coordinator", "coordinator@curavia.test"],
  ["Hospital desk", "hospital@curavia.test"],
] as const;

export default function LoginForm({ showDemo }: { showDemo: boolean }) {
  const [state, formAction, pending] = useActionState(login, null);
  const [who, setWho] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [arriving, setArriving] = useState(false);
  useKeyboardAware();
  const [talking, setTalking] = useState(false);
  const coordinator = useCoordinator();
  const [first, setFirst] = useState("");
  useEffect(() => { try { setFirst(localStorage.getItem("curavia-first-name") ?? ""); } catch { /* ignore */ } }, []);

  // While the page loads, the note changes to say your case is being opened.
  useEffect(() => { if (state?.error) setArriving(false); }, [state]);
  const ready = who.trim().length > 2 && password.length > 0;

  return (
    <div className="lp relative min-h-dvh overflow-hidden bg-lime text-navy">
      <AuthHeader right={<><span className="max-md:hidden">New here?</span> <Link href="/register" className="lp-link md:ml-1">Create account</Link></>} />

      <main className="mx-auto grid max-w-[1560px] gap-5 px-6 pb-10 pt-2 md:min-h-[calc(100vh-110px)] md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:items-center md:gap-16 md:px-14">
        <div className="md:hidden"><CoordinatorPortrait coordinator={coordinator} size={48} talking={talking} /></div>

        <form
          action={formAction}
          onSubmit={(e) => { if (!ready) e.preventDefault(); else setArriving(true); }}
          className="mx-auto w-full max-w-lg max-md:pb-24 md:mx-0"
          noValidate
        >
          <p className="hidden items-center gap-3 text-sm font-semibold uppercase md:flex tracking-[0.16em] text-teal-deep"><span className="hidden h-px w-10 bg-teal md:block" /> Sign in</p>
          <h1 className="text-[2.4rem] leading-[1] md:mt-4 md:text-[4.6rem]">{first ? <>Welcome back, <em>{first}.</em></> : <>Welcome <em>back.</em></>}</h1>
          <p className="mt-4 hidden max-w-sm text-lg text-navy/75 md:block">Pick up where you left off: your reports, your quotes and your conversation with your coordinator.</p>

          <div className="mt-6 space-y-5 md:mt-9 md:space-y-7">
            <div>
              <label htmlFor="who" className="lp-label">Email or phone</label>
              <input id="who" name="who" value={who} onChange={(e) => setWho(e.target.value)} autoComplete="username" autoCapitalize="none" ref={focusOnDesktop} enterKeyHint="next" spellCheck={false} className="lp-input" placeholder="Email, or phone with +country code" />
            </div>
            <div>
              <label htmlFor="password" className="lp-label">Password</label>
              <div className="relative">
                <input id="password" name="password" type={showPw ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" enterKeyHint="go" className="lp-input pr-16" placeholder="Your password" />
                <button type="button" onClick={() => setShowPw((v) => !v)} className="absolute right-0 top-2 text-sm font-semibold text-teal-deep">{showPw ? "Hide" : "Show"}</button>
              </div>
            </div>
          </div>

          {state?.error && <p key={state.error} className="mt-5 text-base font-semibold text-danger lp-shake" role="alert">{state.error}</p>}

          <button type="submit" disabled={!ready || pending} className="lp-btn lp-btn-lg mt-6 w-full md:mt-8">{pending ? "Signing you in…" : "Sign in"}</button>
          <p className="mt-4 hidden text-sm text-navy/60 md:block">With a phone number, include your country code, like +44.</p>

          {showDemo && (
            <p className="mt-6 text-sm text-navy/65 md:mt-8">
              Demo accounts (tap to fill, password <b>curavia123</b>):{" "}
              {DEMO.map(([label, email], i) => (
                <span key={email}>
                  <button type="button" onClick={() => { setWho(email); setPassword("curavia123"); }} className="font-semibold text-teal-deep underline">{label}</button>
                  {i < DEMO.length - 1 ? ", " : ""}
                </span>
              ))}
            </p>
          )}
        </form>

        <div className="hidden flex-col items-center md:flex">
          <CoordinatorPortrait coordinator={coordinator} size={400} talking={talking} />
          <Lines
            key={String(arriving) + first + (coordinator?.name ?? "")}
            lines={arriving ? ["One moment, I'm opening your case."] : [first ? `Welcome back, ${first}.` : "Welcome back.", "Your case is exactly where you left it."]}
            onTalking={setTalking}
            className="mt-8 max-w-sm text-center font-display text-navy/75"
            lastClassName="text-[1.7rem] leading-snug text-navy"
          />
        </div>
      </main>
    </div>
  );
}
