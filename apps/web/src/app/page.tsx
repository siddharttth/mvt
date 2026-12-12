import Link from "next/link";
import { getUser, homeFor } from "@/lib/auth";
import { Logo, btn, btnGhost } from "@/components/ui";

const steps = [
  ["Tell us your case", "Share the condition and upload your reports. A medical coordinator checks them within a day."],
  ["Compare real quotes", "Two or three partner hospitals send an opinion and a price range. You see them side by side."],
  ["Talk to the surgeon", "A video call with the doctor before you decide anything."],
  ["Land and be looked after", "Airport pickup, a hotel near the hospital, an interpreter, daily updates. One person on call throughout."],
  ["Recover and fly home", "Follow-up visits, discharge records and your return trip are all planned and visible."],
];

const treatments = [
  ["Orthopedics", "Knee and hip replacement, spine surgery", "from $4,500"],
  ["Oncology", "Radiation, chemotherapy, robotic surgery", "from $5,000"],
  ["Cardiology", "Bypass, valve repair, angioplasty", "from $5,500"],
  ["Fertility", "IVF and related treatment", "from $2,500"],
];

export default async function Home() {
  const user = await getUser();
  return (
    <div>
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5">
        <Logo />
        <nav className="flex items-center gap-5 text-sm font-medium">
          <Link href="/hospitals" className="text-muted hover:text-ink">Hospitals</Link>
          {user ? (
            <Link href={homeFor(user.role)} className={btn}>Open dashboard</Link>
          ) : (
            <>
              <Link href="/login" className="text-muted hover:text-ink">Sign in</Link>
              <Link href="/register" className={btn}>Start a case</Link>
            </>
          )}
        </nav>
      </header>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 pb-20 pt-12 md:grid-cols-5">
        <div className="md:col-span-3">
          <h1 className="text-5xl font-semibold leading-[1.05] md:text-6xl">
            Treatment in India, with someone beside you from landing to flight home.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">
            Curavia compares hospital quotes for you, then runs the whole stay: the airport pickup, the cab, the hotel near the ward,
            the interpreter, the daily updates. You see every step, live.
          </p>
          <div className="mt-8 flex gap-3">
            <Link href="/register" className={btn}>Share your case, free</Link>
            <Link href="#how" className={btnGhost}>How it works</Link>
          </div>
        </div>
        <aside className="rounded-2xl border border-line bg-card p-5 md:col-span-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">Your trip, as you would see it</p>
          <ul className="mt-4 space-y-4 text-sm">
            {[
              ["Mon 14:30", "Airport pickup", "Driver Ravi · Terminal 3", "Confirmed"],
              ["Mon 17:00", "Hotel check-in", "5 min from the hospital", "Confirmed"],
              ["Tue 09:00", "Admission", "Orthopedics, Dr. Mehra", "Planned"],
              ["Wed 07:30", "Procedure", "Your coordinator is with family", "Planned"],
            ].map(([t, a, b, s]) => (
              <li key={a} className="flex gap-3">
                <span className="w-20 shrink-0 text-xs text-muted">{t}</span>
                <span className="flex-1">
                  <span className="block font-semibold">{a}</span>
                  <span className="text-muted">{b}</span>
                </span>
                <span className="text-xs font-semibold text-brand">{s}</span>
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <section id="how" className="border-y border-line bg-card">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-3xl font-semibold">How it works</h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-5">
            {steps.map(([h, p], i) => (
              <li key={h}>
                <span className="font-display text-3xl text-saffron">{i + 1}</span>
                <h3 className="mt-1 text-lg font-semibold">{h}</h3>
                <p className="mt-1 text-sm text-muted">{p}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-semibold">What we help with</h2>
        <p className="mt-1 text-sm text-muted">Indicative starting prices only. Real quotes come from hospitals after they review your reports.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {treatments.map(([n, d, p]) => (
            <div key={n} className="rounded-xl border border-line bg-card p-5">
              <h3 className="text-xl font-semibold">{n}</h3>
              <p className="mt-1 text-sm text-muted">{d}</p>
              <p className="mt-4 font-semibold text-brand">{p}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-line px-4 py-8 text-center text-sm text-muted">
        Curavia is a facilitation service. It does not provide medical care. Prototype build.
      </footer>
    </div>
  );
}
