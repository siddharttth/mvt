import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { Badge, Card, ErrorBanner, Stepper, Tabs, btn, btnGhost, input, Field } from "@/components/ui";
import Chat from "@/components/Chat";
import AutoRefresh from "@/components/AutoRefresh";
import { acceptAgreement, acceptQuote, addDocuments, payDeposit, sendMessage, setTravelDates, submitReview } from "@/actions/cases";
import { URGENCY_LABEL, taskLabel, DEPOSIT_PCT } from "@/lib/constants";
import { dt, usd } from "@/lib/format";

export const dynamic = "force-dynamic";

const statusTone = { PLANNED: "muted", CONFIRMED: "brand", DONE: "brand", ISSUE: "danger" } as const;
const statusText = { PLANNED: "Planned", CONFIRMED: "Confirmed", DONE: "Done", ISSUE: "Needs attention" } as const;

export default async function CasePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ tab?: string; error?: string }>;
}) {
  const user = await requireRole("PATIENT");
  const { id } = await params;
  const { tab = "overview", error } = await searchParams;
  const c = await db.case.findFirst({
    where: { id, patientId: user.id },
    include: {
      documents: { orderBy: { createdAt: "asc" } },
      coordinator: true,
      requests: { include: { hospital: true, quote: true } },
      booking: { include: { quote: { include: { request: { include: { hospital: true } } } } } },
      tasks: { include: { vendor: true }, orderBy: { scheduledAt: "asc" } },
      messages: { include: { sender: true }, orderBy: { createdAt: "asc" } },
      review: true,
    },
  });
  if (!c) notFound();
  const quotes = c.requests.filter((r) => r.quote);
  const showQuotes = ["QUOTES_READY", "BOOKED", "IN_INDIA", "RECOVERY", "COMPLETED"].includes(c.stage);
  const tabs: [string, string][] = [
    ["overview", "Overview"],
    ["quotes", `Quotes${showQuotes && quotes.length ? ` (${quotes.length})` : ""}`],
    ["booking", "Booking"],
    ["trip", "Trip"],
    ["chat", "Chat"],
  ];
  const base = `/app/${c.id}`;

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-3xl font-semibold">{c.condition}</h1>
            <p className="text-muted">{c.patientName} · {c.specialty} · {c.country}</p>
          </div>
          <p className="text-sm text-muted">
            Coordinator: <span className="font-semibold text-ink">{c.coordinator?.name ?? "being assigned"}</span>
          </p>
        </div>
        <Stepper stage={c.stage} />
      </div>
      <ErrorBanner msg={error} />
      <Tabs base={base} tabs={tabs} active={tab} />

      {tab === "overview" && (
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="space-y-2 text-sm">
            <h2 className="text-lg font-semibold">Case details</h2>
            <p className="whitespace-pre-wrap">{c.description}</p>
            <p className="text-muted">
              Urgency: {URGENCY_LABEL[c.urgency]} · Budget: {c.budgetUsd ? usd(c.budgetUsd) : "not set"} · Travelling with {c.attendants}
            </p>
          </Card>
          <Card className="space-y-3">
            <h2 className="text-lg font-semibold">Reports</h2>
            <ul className="space-y-1 text-sm">
              {c.documents.length === 0 && <li className="text-muted">Nothing uploaded yet.</li>}
              {c.documents.map((d) => (
                <li key={d.id}>
                  <a className="text-brand hover:underline" href={`/api/files/${d.id}`} target="_blank">{d.filename}</a>
                  <span className="text-muted"> · {(d.size / 1024).toFixed(0)} KB</span>
                </li>
              ))}
            </ul>
            <form action={addDocuments.bind(null, c.id)} className="flex gap-2">
              <input name="files" type="file" multiple accept=".pdf,.jpg,.jpeg,.png,.zip" className={input} required />
              <button className={btnGhost}>Upload</button>
            </form>
          </Card>
          <Card className="md:col-span-2">
            <h2 className="text-lg font-semibold">What happens next</h2>
            <p className="mt-1 text-sm text-muted">
              {{
                SUBMITTED: "Your coordinator will review your case and reports, usually within one working day.",
                SCREENING: "We are checking your reports are complete and picking the best-fit hospitals.",
                QUOTING: "Hospitals are reviewing your case. Opinions and quotes usually arrive in 48 to 72 hours.",
                QUOTES_READY: "Your quotes are ready. Compare them in the Quotes tab and choose one.",
                BOOKED: "Booked. Accept the agreement, pay the deposit, and add your travel dates in the Booking tab.",
                IN_INDIA: "You are in India. Your trip timeline shows every pickup, appointment and update.",
                RECOVERY: "Recovery stage. Follow-ups and your return trip are listed in the Trip tab.",
                COMPLETED: "All done. We would love to hear how it went, in the Trip tab.",
              }[c.stage]}
            </p>
          </Card>
        </div>
      )}

      {tab === "quotes" && (
        <div className="space-y-4">
          {!showQuotes || quotes.length === 0 ? (
            <Card className="text-sm text-muted">Quotes will appear here once your coordinator has collected and checked them.</Card>
          ) : (
            <div className="grid gap-4 lg:grid-cols-3">
              {quotes.map(({ hospital: h, quote: q }) => (
                <Card key={q!.id} className={`flex flex-col space-y-3 ${c.booking?.quoteId === q!.id ? "border-brand ring-2 ring-brand-soft" : ""}`}>
                  <div>
                    <h2 className="text-xl font-semibold">{h.name}</h2>
                    <p className="text-sm text-muted">{h.city}</p>
                    <div className="mt-2 flex flex-wrap gap-1">{h.accreditations.map((a) => <Badge key={a} t="brand">{a}</Badge>)}</div>
                  </div>
                  <p className="font-display text-3xl">{usd(q!.costMinUsd)}–{usd(q!.costMaxUsd)}</p>
                  <dl className="space-y-2 text-sm">
                    <div><dt className="text-muted">Doctor</dt><dd>{q!.doctorName}</dd></div>
                    <div><dt className="text-muted">Procedure</dt><dd>{q!.procedure}</dd></div>
                    <div><dt className="text-muted">Hospital stay</dt><dd>{q!.stayDays} days</dd></div>
                    <div><dt className="text-muted">Included</dt><dd>{q!.inclusions}</dd></div>
                    {q!.exclusions && <div><dt className="text-muted">Not included</dt><dd>{q!.exclusions}</dd></div>}
                    <div><dt className="text-muted">Doctor&apos;s opinion</dt><dd className="whitespace-pre-wrap">{q!.opinion}</dd></div>
                  </dl>
                  <div className="mt-auto pt-2">
                    {c.stage === "QUOTES_READY" ? (
                      <form action={acceptQuote.bind(null, c.id, q!.id)}>
                        <button className={`${btn} w-full`}>Choose this hospital</button>
                      </form>
                    ) : c.booking?.quoteId === q!.id ? (
                      <Badge t="brand">Your choice</Badge>
                    ) : null}
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === "booking" && (
        <div className="max-w-2xl space-y-4">
          {!c.booking ? (
            <Card className="text-sm text-muted">Choose a quote first. Your agreement and deposit appear here.</Card>
          ) : (
            <>
              <Card className="space-y-3 text-sm">
                <h2 className="text-lg font-semibold">Service agreement</h2>
                <p>
                  Curavia coordinates your treatment at <b>{c.booking.quote.request.hospital.name}</b> and your stay in India. Curavia is not a
                  medical provider; clinical decisions and outcomes are the responsibility of the treating hospital. Quotes are estimates and may
                  change after in-person evaluation. The deposit is {DEPOSIT_PCT}% of the upper estimate.
                </p>
                {c.booking.agreementAcceptedAt ? (
                  <Badge t="brand">Accepted {dt(c.booking.agreementAcceptedAt)}</Badge>
                ) : (
                  <form action={acceptAgreement.bind(null, c.id)}><button className={btn}>I agree</button></form>
                )}
              </Card>
              <Card className="space-y-3 text-sm">
                <h2 className="text-lg font-semibold">Deposit</h2>
                <p className="font-display text-3xl">{usd(c.booking.depositUsd)}</p>
                {c.booking.depositStatus === "PAID" ? (
                  <Badge t="brand">Paid</Badge>
                ) : (
                  <form action={payDeposit.bind(null, c.id)} className="space-y-2">
                    <button className={btn}>Pay deposit (demo)</button>
                    <p className="text-xs text-muted">Prototype: no real payment is taken.</p>
                  </form>
                )}
              </Card>
              <Card className="space-y-3">
                <h2 className="text-lg font-semibold">Your travel dates</h2>
                <form action={setTravelDates.bind(null, c.id)} className="grid gap-3 sm:grid-cols-3">
                  <Field label="Arrive in India">
                    <input type="date" name="arrivalDate" defaultValue={c.arrivalDate?.toISOString().slice(0, 10)} className={input} />
                  </Field>
                  <Field label="Plan to leave">
                    <input type="date" name="departureDate" defaultValue={c.departureDate?.toISOString().slice(0, 10)} className={input} />
                  </Field>
                  <div className="flex items-end"><button className={btnGhost}>Save dates</button></div>
                </form>
                <p className="text-xs text-muted">You arrange flights and any travel documents yourself. Share flight details in Chat.</p>
              </Card>
            </>
          )}
        </div>
      )}

      {tab === "trip" && (
        <div className="max-w-2xl space-y-6">
          <AutoRefresh seconds={15} />
          {c.tasks.length === 0 ? (
            <Card className="text-sm text-muted">Your coordinator will build your trip plan after booking. It appears here as it is confirmed.</Card>
          ) : (
            <ol className="relative space-y-4 border-l-2 border-line pl-6">
              {c.tasks.map((t) => (
                <li key={t.id} className="relative">
                  <span className={`absolute -left-[2.1rem] top-4 h-3 w-3 rounded-full ring-4 ring-paper ${t.status === "DONE" ? "bg-brand" : t.status === "ISSUE" ? "bg-danger" : "bg-saffron"}`} />
                  <Card className="space-y-1 text-sm">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs text-muted">{dt(t.scheduledAt)} · {taskLabel(t.type)}</p>
                        <h3 className="text-lg font-semibold">{t.title}</h3>
                      </div>
                      <Badge t={statusTone[t.status]}>{statusText[t.status]}</Badge>
                    </div>
                    {t.details && <p>{t.details}</p>}
                    {t.vendor && <p className="text-muted">{t.vendor.name} · <a className="text-brand" href={`tel:${t.vendor.phone}`}>{t.vendor.phone}</a></p>}
                  </Card>
                </li>
              ))}
            </ol>
          )}
          {["RECOVERY", "COMPLETED"].includes(c.stage) && (
            <Card className="space-y-3">
              <h2 className="text-lg font-semibold">How was your experience?</h2>
              <form action={submitReview.bind(null, c.id)} className="space-y-3">
                <select name="rating" defaultValue={c.review?.rating ?? 5} className={input}>
                  {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} / 5</option>)}
                </select>
                <textarea name="body" rows={3} defaultValue={c.review?.body} className={input} placeholder="What went well, and what could be better?" />
                <button className={btn}>{c.review ? "Update review" : "Submit review"}</button>
              </form>
            </Card>
          )}
        </div>
      )}

      {tab === "chat" && (
        <div className="max-w-2xl">
          <Chat messages={c.messages} meId={user.id} action={sendMessage.bind(null, c.id)} placeholder="Message your coordinator…" />
        </div>
      )}
    </div>
  );
}
