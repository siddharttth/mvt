import CountUp from "./CountUp";
import Reveal from "./Reveal";

export default function Numbers() {
  const items = [
    { big: <CountUp to={507244} />, label: "people came to India for medical treatment in 2025" },
    { big: <>48–72 h</>, label: "for hospitals to send you an opinion and a price" },
    { big: <>1</>, label: "coordinator with you from landing to flight home" },
  ];
  return (
    <section className="mx-auto max-w-6xl px-5 py-28">
      <div className="grid gap-12 md:grid-cols-3 md:gap-0">
        {items.map((it, i) => (
          <Reveal key={i} delay={i * 120} className={`md:px-10 ${i > 0 ? "md:border-l md:border-navy/15" : "md:pl-0"}`}>
            <p className="font-display text-5xl font-semibold tracking-tight text-navy md:text-6xl">{it.big}</p>
            <p className="mt-3 max-w-[16rem] text-navy/75">{it.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
