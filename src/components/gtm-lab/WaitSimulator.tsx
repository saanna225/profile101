import { useState } from "react";

/** Example threshold only. It is a number to test, not a recommendation. */
const THRESHOLD = 10;

const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/** A simulation of a non-blocking sponsored card shown only while the agent is still working. */
const WaitSimulator = () => {
  const [wait, setWait] = useState(42);
  const [inventory, setInventory] = useState(true);
  const long = wait >= THRESHOLD;
  const show = long && inventory;

  return (
    <div className="rounded-2xl border-[1.5px] p-4 md:p-6" style={{ borderColor: "var(--m-ink)", background: "var(--m-soft)" }}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] opacity-70">Wait time simulator</p>
        <span className="rounded-full border-[1.5px] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em]" style={{ borderColor: "var(--m-ink)" }}>
          Simulation
        </span>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em]">How long the agent has been working</span>
          <input
            type="range"
            min={0}
            max={90}
            value={wait}
            onChange={(e) => setWait(Number(e.target.value))}
            aria-valuetext={`${wait} seconds`}
            className="mt-2 w-full accent-[#172D4B]"
          />
          <span className="font-mono text-sm">{fmt(wait)}</span>
        </label>
        <label className="flex items-center gap-3 self-end">
          <input type="checkbox" checked={inventory} onChange={(e) => setInventory(e.target.checked)} className="h-5 w-5 accent-[#172D4B]" />
          <span className="text-[15px]">Relevant inventory is available</span>
        </label>
      </div>

      <div className="mt-5 mx-auto max-w-md rounded-[22px] border-[1.5px] bg-white p-4 space-y-2.5" style={{ borderColor: "var(--m-ink)" }} aria-live="polite">
        <div className="flex justify-end">
          <p className="max-w-[88%] rounded-2xl border-[1.5px] px-3 py-1.5 text-[13px] leading-snug" style={{ background: "var(--m-accent)", borderColor: "var(--m-ink)" }}>
            Find a small hike near Ocean Beach, then a place to hang out after.
          </p>
        </div>
        <p className="inline-flex items-center gap-2 rounded-full border-[1.5px] px-3 py-1 font-mono text-[11px]" style={{ borderColor: "var(--m-ink)" }}>
          <span className="inline-block h-2 w-2 rounded-full" style={{ background: "var(--m-ink)" }} />
          Agent is working · 4 in progress · {fmt(wait)}
        </p>

        {show ? (
          <div key="ad" className="lab-pop rounded-2xl border-[1.5px] p-3" style={{ borderColor: "var(--m-ink)" }}>
            <div className="flex items-center justify-between">
              <span className="rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em]" style={{ background: "var(--m-ink)", color: "var(--m-bg)" }}>
                Sponsored
              </span>
              <span className="text-[11px] opacity-60">Example advertiser</span>
            </div>
            <div className="mt-2 grid grid-cols-[72px_1fr] gap-3">
              <div className="lab-placeholder grid place-items-center rounded-xl border-[1.5px] border-dashed text-center" style={{ borderColor: "var(--m-ink)", background: "var(--m-accent)" }}>
                <span className="px-1 font-mono text-[9px] uppercase leading-tight tracking-wider">Product image</span>
              </div>
              <div>
                <p className="font-serif text-[16px] font-semibold leading-tight">Trail ready, any weather</p>
                <p className="mt-1 text-[12.5px] leading-snug opacity-80">Light hiking gear while you wait. It matches the hike in the request.</p>
              </div>
            </div>
          </div>
        ) : (
          <p className="rounded-xl border-[1.5px] border-dashed px-3 py-3 text-[13px] opacity-75" style={{ borderColor: "var(--m-ink)" }}>
            {!long ? "No ad. The wait is short, so nothing is shown." : "No fill. There is nothing relevant, so nothing is shown."}
          </p>
        )}
      </div>

      <p className="mt-3 text-center text-[12px] opacity-70">
        Simulated. The {THRESHOLD} second threshold is an example to test. This is not a real Shapes screen and not an ad served by Koah.
      </p>
    </div>
  );
};

export default WaitSimulator;
