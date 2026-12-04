import { useState } from "react";

const SCENARIOS = [
  {
    key: "chat",
    label: "Small talk",
    user: "What should I cook tonight?",
    level: "none",
    result: "empty",
    note: "No shopping intent, so no request is sent.",
  },
  {
    key: "browse",
    label: "Browsing ideas",
    user: "Any gift ideas for a friend who likes football?",
    level: "low",
    result: "empty",
    note: "Some interest, but no goal or budget yet. The slot stays empty.",
  },
  {
    key: "ready",
    label: "Ready to buy",
    user: "Gift for a football fan, $200 budget. Maybe gaming?",
    level: "ready",
    result: "eligible",
    note: "Goal and budget are clear. A request would be made after the reply.",
  },
] as const;

/** A tiny, fully simulated eligibility check. It never calls any SDK. */
const DevSimulator = () => {
  const [i, setI] = useState(2);
  const s = SCENARIOS[i];
  const eligible = s.result === "eligible";

  return (
    <div className="rounded-2xl border-[1.5px] p-4 md:p-6" style={{ borderColor: "var(--m-ink)", background: "var(--m-soft)" }}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] opacity-70">Eligibility simulator</p>
        <span className="rounded-full border-[1.5px] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em]" style={{ borderColor: "var(--m-ink)" }}>
          Simulation
        </span>
      </div>

      <div role="group" aria-label="Choose a conversation" className="mt-4 flex flex-wrap gap-2">
        {SCENARIOS.map((sc, idx) => (
          <button
            key={sc.key}
            type="button"
            aria-pressed={i === idx}
            onClick={() => setI(idx)}
            className="rounded-full border-[1.5px] px-3 py-1.5 text-[13px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              borderColor: "var(--m-ink)",
              background: i === idx ? "var(--m-ink)" : "transparent",
              color: i === idx ? "var(--m-bg)" : "var(--m-ink)",
              outlineColor: "var(--m-ink)",
            }}
          >
            {sc.label}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl bg-[#0E1D33] p-4 font-mono text-[12.5px] leading-relaxed text-[#F3F0E7]" aria-live="polite">
          <p className="text-[#EBC68B]">{"// user said"}</p>
          <p>"{s.user}"</p>
          <p className="mt-2 text-[#EBC68B]">{"// result"}</p>
          <p>
            intent: <span className="text-[#C5D9F5]">{s.level}</span>
          </p>
          <p>
            slot: <span className="text-[#9ED0B0]">{eligible ? "eligible" : "empty"}</span>
          </p>
          <p className="mt-2 opacity-70">{s.note}</p>
        </div>

        <div className="grid place-items-center rounded-xl border-[1.5px] border-dashed p-3" style={{ borderColor: "var(--m-ink)", minHeight: 150 }}>
          {eligible ? (
            <div key="card" className="lab-pop w-full max-w-[250px] rounded-xl border-[1.5px] bg-white p-3" style={{ borderColor: "var(--m-ink)", color: "#172D4B" }}>
              <span className="rounded-full px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider" style={{ background: "#172D4B", color: "#F3F0E7" }}>
                Sponsored
              </span>
              <p className="mt-2 font-serif text-[15px] font-semibold leading-tight">Game day, any day</p>
              <p className="mt-1 text-[12px] opacity-75">Example card rendered by the simulation.</p>
            </div>
          ) : (
            <p className="text-center text-[13px] opacity-70">
              No fill. Nothing is shown, and the
              <br />
              conversation carries on as normal.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default DevSimulator;
