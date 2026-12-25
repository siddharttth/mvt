"use client";

import Link from "next/link";
import { useActionState, useEffect, useMemo, useRef, useState } from "react";
import { parsePhoneNumberFromString, type CountryCode } from "libphonenumber-js/min";
import { register } from "@/actions/auth";
import { AUTH_COUNTRIES, countryByIso } from "@/lib/countries";
import { deskLine } from "@/lib/deskTime";
import { isValidPhone } from "@/lib/phone";
import AuthHeader from "./AuthHeader";
import CoordinatorPortrait from "./CoordinatorPortrait";
import Lines from "./Lines";
import { useCoordinator } from "./useCoordinator";
import { focusOnDesktop, useKeyboardAware } from "./useKeyboardAware";

const TYPOS: Record<string, string> = { "gmial.com": "gmail.com", "gmai.com": "gmail.com", "gnail.com": "gmail.com", "gmail.co": "gmail.com", "hotmial.com": "hotmail.com", "yahooo.com": "yahoo.com", "outlok.com": "outlook.com" };
const emailOk = (e: string) => /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(e.trim());
const groupDigits = (digits: string, iso: string) => {
  const p = parsePhoneNumberFromString(digits, iso as CountryCode);
  return p?.isValid() ? p.formatInternational().replace(/^\+\d+\s*/, "") : digits;
};

// The questions people tap when they hesitate. Answered in the coordinator's voice.
const FAQ = [
  ["Is my data safe?", "Your health details stay private. Nothing is shared with a hospital until you say yes."],
  ["What does this cost?", "Creating an account and receiving hospital opinions is free. You only pay for treatment, and every quote lists exactly what's included."],
  ["What happens next?", "We match you with a coordinator, who reviews your case and brings you hospital opinions, usually within 48 to 72 hours."],
] as const;

const STEP_COUNT = 5; // name, country, phone, email, password; 5 means "all done"

export default function RegisterConversation() {
  const [state, formAction, pending] = useActionState(register, null);
  const coordinator = useCoordinator();
  const [name, setName] = useState("");
  const [iso, setIso] = useState("");
  const [national, setNational] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [step, setStep] = useState(0);
  const [tried, setTried] = useState(false);
  const [faq, setFaq] = useState<number | null>(null);
  const [nod, setNod] = useState(0);
  const [talking, setTalking] = useState(false);
  useKeyboardAware();
  const endRef = useRef<HTMLDivElement>(null);
  const follow = () => endRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  useEffect(() => { if (faq !== null || state?.error) follow(); }, [faq, state?.error]); // eslint-disable-line react-hooks/exhaustive-deps

  const country = countryByIso(iso);
  const ok = useMemo(
    () => [name.trim().length >= 2, !!iso, !!iso && isValidPhone(national, iso), emailOk(email), password.length >= 8],
    [name, iso, national, email, password],
  );
  const first = name.trim().split(/\s+/)[0];
  const who = coordinator?.name ?? "";
  const typo = TYPOS[email.split("@")[1]?.toLowerCase() ?? ""];
  const strength = Math.min(4, (password.length >= 8 ? 1 : 0) + (password.length >= 12 ? 1 : 0) + (/[A-Z]/.test(password) && /[a-z]/.test(password) ? 1 : 0) + (/\d/.test(password) && /[^A-Za-z0-9]/.test(password) ? 1 : 0));

  // What she says at each step, and the question she leaves you with (shown again, quietly, once you have answered).
  const lines: string[][] = [
    [`Hi, I'm ${who}, ${coordinator?.role ?? ""}.`, "Thank you for trusting us with something this important.", "What should I call you?"],
    [`Lovely to meet you, ${first}.`, "Which country do you live in?"],
    [iso ? deskLine(iso) : "", "What's the best number to reach you on? WhatsApp is fine."].filter(Boolean),
    ["Thank you. Which email should we use to keep you updated?"],
    [`Last one, ${first}. Choose a password.`],
    [
      `You're all set, ${first}.`,
      `We'll only use ${country?.dial ?? ""} ${national} to reach you about your care.`,
      "Next, we'll match you with a personal coordinator. You can message them any time from your dashboard.",
    ],
  ];
  const questionOf = (i: number) => lines[i][lines[i].length - 1];
  const answerOf = (i: number) => [name, country?.name ?? "", `${country?.dial ?? ""} ${national}`, email, "•".repeat(Math.min(password.length, 12))][i];

  const go = () => {
    if (!ok[step]) { setTried(true); return; }
    setTried(false); setFaq(null); setNod((n) => n + 1);
    const firstWrong = ok.findIndex((v) => !v);
    setStep(firstWrong === -1 ? STEP_COUNT : firstWrong);
  };
  const edit = (i: number) => { setStep(i); setTried(false); setFaq(null); };

  // a server complaint (duplicate email or phone) takes you back to the answer it is about
  useEffect(() => {
    if (!state?.error) return;
    if (/email/i.test(state.error)) setStep(3);
    else if (/phone/i.test(state.error)) setStep(2);
  }, [state]);

  const inputCls = (valid: boolean) => `lp-input !text-[1.6rem] xl:!text-[2rem] ${valid ? "is-ok" : tried ? "is-bad" : ""}`;
  const answered = ok.filter(Boolean).length;
  const quiet = "font-display text-xl text-navy/45";

  return (
    <div className="lp relative min-h-dvh overflow-hidden bg-lime text-navy">
      <AuthHeader right={<><span className="max-md:hidden">Already registered?</span> <Link href="/login" className="lp-link md:ml-1">Sign in</Link></>} />

      <main className="mx-auto grid max-w-[1560px] gap-5 px-6 pb-10 pt-2 md:min-h-[calc(100vh-100px)] md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:items-start md:gap-16 md:px-14 md:pb-16 md:pt-[7vh]">
        {/* phones: the coordinator, compact */}
        <div className="md:hidden"><CoordinatorPortrait coordinator={coordinator} size={48} nod={nod} talking={talking} /></div>

        <form
          action={formAction}
          noValidate
          onSubmit={(e) => {
            if (step < STEP_COUNT) { e.preventDefault(); go(); return; }
            try { localStorage.setItem("curavia-first-name", first); } catch { /* ignore */ }
          }}
          className="mx-auto w-full max-w-2xl md:mx-0"
        >
          {/* the real values travel in hidden fields, so the visible field can change from step to step */}
          <input type="hidden" name="name" value={name} /><input type="hidden" name="iso" value={iso} />
          <input type="hidden" name="national" value={national} /><input type="hidden" name="email" value={email} />
          <input type="hidden" name="password" value={password} />

          <div className="mb-5 h-[3px] md:mb-8 w-full rounded bg-navy/15" aria-hidden>
            <div className="h-full rounded bg-teal transition-all duration-700" style={{ width: `${(answered / STEP_COUNT) * 100}%` }} />
          </div>

          {/* what you have already told her: quiet, and tappable if you want to change it */}
          <div className="mb-4 space-y-2 md:mb-6 md:space-y-4">
            {[0, 1, 2, 3, 4].filter((i) => i < step && ok[i]).map((i) => (
              <div key={i}>
                <p className={quiet + " max-md:hidden"}>{questionOf(i)}</p>
                <button type="button" onClick={() => edit(i)} className="mt-0.5 text-left font-display text-2xl text-teal-deep underline-offset-4 hover:underline">{answerOf(i)}</button>
              </div>
            ))}
          </div>

          {/* her current words */}
          <Lines
            key={step}
            lines={lines[step]}
            onTalking={setTalking}
            onReveal={follow}
            className="font-display text-navy/75"
            lastClassName={step === STEP_COUNT ? "mb-5 text-[1.7rem] leading-snug text-navy md:text-[2rem] xl:text-[2.3rem]" : "mb-5 text-[2.1rem] leading-[1.1] text-navy md:text-[2.6rem] xl:text-[3.4rem]"}
          />

          {step < STEP_COUNT ? (
            <>
              {step === 0 && <input aria-label="Your name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" ref={focusOnDesktop} enterKeyHint="next" className={inputCls(ok[0])} placeholder="Your name" />}

              {step === 1 && (
                <div>
                  <p className="mb-3 flex flex-wrap gap-x-5 gap-y-1 text-base">
                    {AUTH_COUNTRIES.slice(0, 3).map((c) => (
                      <button key={c.iso} type="button" onClick={() => setIso(c.iso)} className={`font-semibold underline underline-offset-4 ${iso === c.iso ? "text-teal-deep" : "text-navy/70"}`}>{c.name}</button>
                    ))}
                  </p>
                  <select aria-label="Country" value={iso} onChange={(e) => setIso(e.target.value)} className={inputCls(!!iso) + " !text-xl"}>
                    <option value="" disabled>Or choose another country</option>
                    {AUTH_COUNTRIES.map((c) => <option key={c.iso} value={c.iso}>{c.name}</option>)}
                  </select>
                </div>
              )}

              {step === 2 && (
                <div className="flex items-baseline gap-3">
                  <span className="text-2xl text-navy/60">{country?.dial}</span>
                  <input
                    aria-label="Phone / WhatsApp" type="tel" inputMode="tel" autoComplete="tel-national" autoFocus enterKeyHint="next" value={national}
                    onChange={(e) => setNational(groupDigits(e.target.value.replace(/[^\d]/g, ""), iso))}
                    className={inputCls(ok[2])} placeholder="Your number"
                  />
                </div>
              )}

              {step === 3 && (
                <div>
                  <input aria-label="Email" type="email" inputMode="email" autoComplete="email" autoFocus enterKeyHint="next" value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls(ok[3])} placeholder="you@example.com" />
                  {typo && <button type="button" onClick={() => setEmail(email.split("@")[0] + "@" + typo)} className="mt-2 text-sm font-semibold text-teal-deep underline">Did you mean @{typo}?</button>}
                </div>
              )}

              {step === 4 && (
                <div>
                  <div className="relative">
                    <input aria-label="Password" type={showPw ? "text" : "password"} autoComplete="new-password" autoFocus enterKeyHint="done" value={password} onChange={(e) => setPassword(e.target.value)} className={inputCls(ok[4]) + " pr-16"} placeholder="At least 8 characters" />
                    <button type="button" onClick={() => setShowPw((v) => !v)} className="absolute right-0 top-3 text-sm font-semibold text-teal-deep">{showPw ? "Hide" : "Show"}</button>
                  </div>
                  <div className="lp-strength mt-3 grid grid-cols-4 gap-1.5" aria-hidden>
                    {[0, 1, 2, 3].map((i) => <i key={i} style={i < strength ? { background: strength >= 3 ? "#35858E" : "#d98324" } : undefined} />)}
                  </div>
                </div>
              )}

              {tried && !ok[step] && (
                <p className="mt-2 text-sm text-danger lp-shake">
                  {["Please tell me your name.", "Please choose the country you live in.", "That doesn't look like a valid number for " + (country?.name ?? "your country") + ".", "That email address doesn't look right.", "Please use at least 8 characters."][step]}
                </p>
              )}

              <div className="mt-5 flex items-center gap-5 md:mt-6">
                <button type="button" onClick={go} disabled={!ok[step]} className="lp-btn lp-btn-lg max-md:w-full">Continue</button>
                <span className="hidden text-sm text-navy/55 md:inline">or press Enter</span>
              </div>

              {/* things people wonder, answered by her */}
              <div className="mt-8 max-md:hidden">
                <p className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
                  {FAQ.map(([q], i) => (
                    <button key={q} type="button" onClick={() => setFaq(faq === i ? null : i)} className={`underline underline-offset-4 ${faq === i ? "font-semibold text-teal-deep" : "text-navy/60"}`}>{q}</button>
                  ))}
                </p>
                {faq !== null && <p key={faq} className="lp-note mt-3 max-w-md font-display text-xl text-navy/80">{FAQ[faq][1]}</p>}
              </div>
            </>
          ) : (
            <div>
              <p className="lp-script mt-1 text-4xl text-teal-deep">— {who}</p>
              <p className="-mt-1 text-sm text-navy/60">{coordinator?.title}</p>
              {state?.error && <p key={state.error} className="mt-4 text-base font-semibold text-danger lp-shake" role="alert">{state.error}</p>}
              <button type="submit" disabled={pending} className="lp-btn lp-btn-lg mt-6">{pending ? "Creating your account…" : "Create my account"}</button>
              <button type="button" onClick={() => edit(0)} className="ml-5 text-sm font-semibold text-teal-deep underline underline-offset-4">Change something</button>
            </div>
          )}
          {step < STEP_COUNT && state?.error && <p key={state.error} className="mt-4 text-base font-semibold text-danger lp-shake" role="alert">{state.error}</p>}
          <div ref={endRef} className="h-8 max-md:h-28" aria-hidden />
        </form>

        {/* laptop: she is the hero */}
        <div className="sticky top-[7vh] hidden justify-center md:flex">
          <CoordinatorPortrait coordinator={coordinator} size={400} nod={nod} talking={talking} />
        </div>
      </main>
    </div>
  );
}
