import { dt } from "@/lib/format";
import { btn, input } from "./ui";
import AutoRefresh from "./AutoRefresh";

type Msg = { id: string; body: string; createdAt: Date; sender: { id: string; name: string; role: string } };

export default function Chat({
  messages,
  meId,
  action,
  placeholder,
}: {
  messages: Msg[];
  meId: string;
  action: (fd: FormData) => Promise<void>;
  placeholder?: string;
}) {
  return (
    <div className="space-y-4">
      <AutoRefresh seconds={8} />
      <div className="max-h-[28rem] space-y-3 overflow-y-auto rounded-lg bg-paper p-4">
        {messages.length === 0 && <p className="text-sm text-muted">No messages yet. Say hello to start the conversation.</p>}
        {messages.map((m) => {
          const mine = m.sender.id === meId;
          return (
            <div key={m.id} className={`flex ${mine ? "justify-end" : ""}`}>
              <div className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm ${mine ? "bg-brand text-white" : "bg-white border border-line"}`}>
                <p className={`mb-0.5 text-xs ${mine ? "text-white/70" : "text-muted"}`}>
                  {m.sender.name} · {dt(m.createdAt)}
                </p>
                <p className="whitespace-pre-wrap">{m.body}</p>
              </div>
            </div>
          );
        })}
      </div>
      <form action={action} className="flex gap-2">
        <input name="body" required className={input} placeholder={placeholder ?? "Write a message…"} autoComplete="off" />
        <button className={btn}>Send</button>
      </form>
    </div>
  );
}
