import { BOARD } from "./data";

// What your trip timeline looks like. Shown all at once, as a plain list.
export default function LiveBoard() {
  return (
    <section data-cam="board" data-act={2} className="relative z-10 bg-navy text-lime">
      <div className="mx-auto grid max-w-[1560px] gap-14 px-6 py-28 md:grid-cols-5 md:px-14">
        <div className="md:col-span-2">
          <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-lime">
            <span className="lp-live" /> Live trip timeline
          </p>
          <h2 className="mt-3 text-5xl leading-[1.02] md:text-7xl">You never have to wonder what happens next.</h2>
          <p className="mt-5 max-w-sm text-lg text-lime/90">Every pickup, appointment and update appears here as it is confirmed, for you and for your family back home.</p>
          <p className="mt-8 text-sm text-lime/70">An example of the timeline you will see.</p>
        </div>

        <ul className="md:col-span-3" aria-label="Example trip timeline">
          {BOARD.map((r) => (
            <li key={r.time + r.what} className="grid grid-cols-[3.4rem_1fr_auto] items-baseline gap-x-3 border-b border-lime/15 py-4 md:grid-cols-[4.2rem_1fr_auto] md:gap-x-4">
              <span className="font-display text-xl tabular-nums text-lime">{r.time}</span>
              <span>
                <span className="block text-lg font-semibold">{r.what}</span>
                <span className="text-sm text-lime/80">{r.detail}</span>
              </span>
              <span className="text-sm font-semibold text-lime">{r.status}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
