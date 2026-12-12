import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { Badge, Card, Stepper, btn, btnGhost, input } from "@/components/ui";
import Chat from "@/components/Chat";
import {
  addIssue, addNote, addTask, claimCase, deleteTask, markCommission, publishQuotes,
  resolveIssue, sendToHospitals, setStage, setTaskStatus,
} from "@/actions/console";
import { sendMessage } from "@/actions/cases";
import { STAGES, TASK_TYPES, URGENCY_LABEL, taskLabel } from "@/lib/constants";
import { ago, day, dt, usd } from "@/lib/format";

export const dynamic = "force-dynamic";
const statuses = ["PLANNED", "CONFIRMED", "DONE", "ISSUE"] as const;

export default async function ConsoleCase({ params }: { params: Promise<{ id: string }> }) {
  const me = await requireRole("COORDINATOR");
  const { id } = await params;
  const c = await db.case.findUnique({
    where: { id },
    include: {
      patient: true,
      coordinator: true,
      documents: true,
      requests: { include: { hospital: true, quote: true }, orderBy: { sentAt: "asc" } },
      booking: { include: { quote: { include: { request: { include: { hospital: true } } } } } },
      tasks: { include: { vendor: true }, orderBy: { scheduledAt: "asc" } },
      messages: { include: { sender: true }, orderBy: { createdAt: "asc" } },
      notes: { include: { author: true }, orderBy: { createdAt: "desc" } },
      issues: { orderBy: { createdAt: "desc" } },
    },
  });
  if (!c) notFound();
  const [hospitals, vendors] = await Promise.all([
    db.hospital.findMany({ orderBy: { name: "asc" } }),
    db.vendor.findMany({ orderBy: { name: "asc" } }),
  ]);
  const sentIds = new Set(c.requests.map((r) => r.hospitalId));
  const unsent = hospitals.filter((h) => !sentIds.has(h.id));
  const answered = c.requests.filter((r) => r.quote);
  const commission = c.booking ? Math.round(((c.booking.quote.costMaxUsd) * c.booking.commissionPct) / 100) : 0;

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-3xl font-semibold">{c.condition}</h1>
            <p className="text-muted">
              {c.patientName}{c.patientAge ? `, ${c.patientAge}` : ""} · {c.country} · {c.specialty} · {URGENCY_LABEL[c.urgency]} · opened {day(c.createdAt)}
            </p>
            <p className="text-sm text-muted">Account: {c.patient.name} · {c.patient.email}{c.patient.phone ? ` · ${c.patient.phone}` : ""}</p>
          </div>
          <div className="flex items-center gap-2">
            {c.coordinator ? <Badge t="brand">{c.coordinator.name}</Badge> : (
              <form action={claimCase.bind(null, c.id)}><button className={btn}>Take this case</button></form>
            )}
            {c.patient.phone && (
              <a className={btnGhost} target="_blank" href={`https://wa.me/${c.patient.phone.replace(/\D/g, "")}`}>WhatsApp</a>
            )}
          </div>
        </div>
        <Stepper stage={c.stage} />
        <form action={async (fd: FormData) => { "use server"; await setStage(c.id, fd.get("stage") as never); }} className="flex items-center gap-2 text-sm">
          <span className="text-muted">Move to</span>
          <select name="stage" defaultValue={c.stage} className={`${input} !w-auto`}>
            {STAGES.map(([k, l]) => <option key={k} value={k}>{l}</option>)}
          </select>
          <button className={btnGhost}>Update stage</button>
        </form>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card className="space-y-3 text-sm">
            <h2 className="text-lg font-semibold">Screening</h2>
            <p className="whitespace-pre-wrap">{c.description}</p>
            <p className="text-muted">Budget: {c.budgetUsd ? usd(c.budgetUsd) : "not given"} · Attendants: {c.attendants}</p>
            <ul className="space-y-1">
              {c.documents.length === 0 && <li className="font-medium text-danger">No reports uploaded. Ask the patient before sending to hospitals.</li>}
              {c.documents.map((d) => (
                <li key={d.id}><a className="text-brand hover:underline" target="_blank" href={`/api/files/${d.id}`}>{d.filename}</a></li>
              ))}
            </ul>
          </Card>

          <Card className="space-y-4">
            <h2 className="text-lg font-semibold">Hospital opinions</h2>
            {c.requests.length === 0 && <p className="text-sm text-muted">Not sent to any hospital yet.</p>}
            {c.requests.map((r) => (
              <div key={r.id} className="rounded-lg border border-line p-3 text-sm">
                <div className="flex justify-between">
                  <p className="font-semibold">{r.hospital.name}</p>
                  {r.quote ? <Badge t="brand">Replied {ago(r.respondedAt!)}</Badge> : <Badge t="saffron">Waiting · sent {ago(r.sentAt)}</Badge>}
                </div>
                {r.quote && (
                  <p className="mt-1 text-muted">
                    {r.quote.doctorName} · {r.quote.procedure} · <b className="text-ink">{usd(r.quote.costMinUsd)}–{usd(r.quote.costMaxUsd)}</b> · {r.quote.stayDays} days
                  </p>
                )}
              </div>
            ))}
            {unsent.length > 0 && (
              <form action={sendToHospitals.bind(null, c.id)} className="space-y-2 border-t border-line pt-3">
                <p className="text-sm font-medium">Send case to hospitals</p>
                <div className="grid gap-1 text-sm sm:grid-cols-2">
                  {unsent.map((h) => (
                    <label key={h.id} className="flex items-center gap-2">
                      <input type="checkbox" name="hospitalId" value={h.id} /> {h.name} <span className="text-muted">· {h.city}</span>
                    </label>
                  ))}
                </div>
                <button className={btnGhost}>Send</button>
              </form>
            )}
            {answered.length > 0 && c.stage !== "QUOTES_READY" && ["QUOTING", "SCREENING", "SUBMITTED"].includes(c.stage) && (
              <form action={publishQuotes.bind(null, c.id)}>
                <button className={btn}>Publish {answered.length} quote{answered.length > 1 ? "s" : ""} to patient</button>
              </form>
            )}
          </Card>

          <Card className="space-y-4">
            <h2 className="text-lg font-semibold">Trip plan</h2>
            {c.tasks.length === 0 && <p className="text-sm text-muted">No tasks yet.</p>}
            <ul className="space-y-2">
              {c.tasks.map((t) => (
                <li key={t.id} className="rounded-lg border border-line p-3 text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-xs text-muted">{dt(t.scheduledAt)} · {taskLabel(t.type)}</p>
                      <p className="font-semibold">{t.title}</p>
                      {t.vendor && <p className="text-muted">{t.vendor.name} · {t.vendor.phone}</p>}
                    </div>
                    <div className="flex items-center gap-1">
                      {statuses.map((s) => (
                        <form key={s} action={setTaskStatus.bind(null, c.id, t.id, s)}>
                          <button className={`rounded-md px-2 py-1 text-xs font-medium ${t.status === s ? "bg-brand text-white" : "bg-[#ece7da] text-muted hover:text-ink"}`}>
                            {s.toLowerCase()}
                          </button>
                        </form>
                      ))}
                      <form action={deleteTask.bind(null, c.id, t.id)}><button className="px-1 text-xs text-danger">✕</button></form>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <form action={addTask.bind(null, c.id)} className="grid gap-2 border-t border-line pt-3 text-sm sm:grid-cols-2">
              <select name="type" className={input}>{TASK_TYPES.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
              <input name="title" required placeholder="e.g. Pickup at T3, driver holds name board" className={input} />
              <input name="scheduledAt" type="datetime-local" required className={input} />
              <select name="vendorId" className={input}>
                <option value="">No vendor</option>
                {vendors.map((v) => <option key={v.id} value={v.id}>{v.name} ({v.type.toLowerCase()})</option>)}
              </select>
              <input name="details" placeholder="Notes visible to the patient" className={`${input} sm:col-span-2`} />
              <button className={`${btnGhost} sm:col-span-2`}>Add task</button>
            </form>
          </Card>

          <Card className="space-y-3">
            <h2 className="text-lg font-semibold">Chat with patient</h2>
            <Chat messages={c.messages} meId={me.id} action={sendMessage.bind(null, c.id)} />
          </Card>
        </div>

        <aside className="space-y-6">
          {c.booking && (
            <Card className="space-y-2 text-sm">
              <h2 className="text-lg font-semibold">Booking</h2>
              <p><b>{c.booking.quote.request.hospital.name}</b></p>
              <p>Agreement: {c.booking.agreementAcceptedAt ? `accepted ${dt(c.booking.agreementAcceptedAt)}` : "pending"}</p>
              <p>Deposit {usd(c.booking.depositUsd)}: <b>{c.booking.depositStatus.toLowerCase()}</b></p>
              <p className="text-muted">Arrival {day(c.arrivalDate)} · Departure {day(c.departureDate)}</p>
              <div className="border-t border-line pt-2">
                <p>Expected commission: <b>{usd(commission)}</b> ({c.booking.commissionPct}% of upper estimate)</p>
                <div className="mt-1 flex gap-1">
                  {["EXPECTED", "INVOICED", "RECEIVED"].map((s) => (
                    <form key={s} action={markCommission.bind(null, c.id, s)}>
                      <button className={`rounded-md px-2 py-1 text-xs font-medium ${c.booking!.commissionStatus === s ? "bg-brand text-white" : "bg-[#ece7da] text-muted"}`}>
                        {s.toLowerCase()}
                      </button>
                    </form>
                  ))}
                </div>
              </div>
            </Card>
          )}

          <Card className="space-y-3 text-sm">
            <h2 className="text-lg font-semibold">Issues</h2>
            {c.issues.map((i) => (
              <div key={i.id} className="flex items-start justify-between gap-2">
                <p className={i.resolved ? "text-muted line-through" : ""}>
                  <Badge t={i.severity === "HIGH" ? "danger" : i.severity === "MEDIUM" ? "saffron" : "muted"}>{i.severity.toLowerCase()}</Badge> {i.title}
                </p>
                {!i.resolved && <form action={resolveIssue.bind(null, c.id, i.id)}><button className="text-xs text-brand">Resolve</button></form>}
              </div>
            ))}
            <form action={addIssue.bind(null, c.id)} className="flex gap-2">
              <input name="title" required placeholder="Log an issue" className={input} />
              <select name="severity" className={`${input} !w-24`} defaultValue="MEDIUM">
                <option value="LOW">Low</option><option value="MEDIUM">Med</option><option value="HIGH">High</option>
              </select>
              <button className={btnGhost}>Add</button>
            </form>
          </Card>

          <Card className="space-y-3 text-sm">
            <h2 className="text-lg font-semibold">Internal notes</h2>
            <p className="text-xs text-muted">Never shown to the patient or hospital.</p>
            <form action={addNote.bind(null, c.id)} className="space-y-2">
              <textarea name="body" rows={2} required className={input} />
              <button className={btnGhost}>Add note</button>
            </form>
            {c.notes.map((n) => (
              <div key={n.id} className="border-t border-line pt-2">
                <p className="whitespace-pre-wrap">{n.body}</p>
                <p className="text-xs text-muted">{n.author.name} · {ago(n.createdAt)}</p>
              </div>
            ))}
          </Card>
        </aside>
      </div>
    </div>
  );
}
