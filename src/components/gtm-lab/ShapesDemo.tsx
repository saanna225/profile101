import { useState } from "react";

type View = "observed" | "proposed";

/**
 * Before and after for the graduation gift scenario.
 * "Observed" is for real screenshots only. "Proposed" is a labelled simulation, not a real Shapes
 * response and not an ad served by Koah.
 */
const ShapesDemo = ({ observedSrc }: { observedSrc?: string }) => {
  const [view, setView] = useState<View>("observed");

  return (
    <div className="rounded-2xl border-[1.5px] p-4 md:p-6" style={{ borderColor: "var(--m-ink)", background: "var(--m-soft)" }}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] opacity-70">Before and after</p>
        <div role="group" aria-label="Choose a view" className="inline-flex rounded-full border-[1.5px] p-1" style={{ borderColor: "var(--m-ink)" }}>
          {(
            [
              ["observed", "Observed product experience"],
              ["proposed", "Proposed contextual placement"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={view === key}
              onClick={() => setView(key)}
              className="rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                background: view === key ? "var(--m-ink)" : "transparent",
                color: view === key ? "var(--m-bg)" : "var(--m-ink)",
                outlineColor: "var(--m-ink)",
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-4 font-serif text-lg leading-snug">
        Scenario: a user is shopping for a graduation gift for a friend who enjoys football. The budget is $200.
      </p>

      {view === "observed" ? (
        <div key="observed" className="lab-rise mt-4">
          <Chip>Observed</Chip>
          {observedSrc ? (
            <img src={observedSrc} alt="Annotated screenshot of my Shapes conversation" loading="lazy" className="mt-3 w-full rounded-xl border-[1.5px]" style={{ borderColor: "var(--m-ink)" }} />
          ) : (
            <div
              className="lab-placeholder mt-3 grid place-items-center rounded-xl border-[1.5px] border-dashed px-6 py-14 text-center"
              style={{ borderColor: "var(--m-ink)", aspectRatio: "16 / 8" }}
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em]">Screenshot placeholder</p>
                <p className="mt-2 max-w-sm text-sm opacity-80">
                  Add your annotated screenshot of the real Shapes conversation here. Only real screenshots belong in this view.
                </p>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div key="proposed" className="lab-rise mt-4">
          <Chip>Proposed · simulated</Chip>
          <div className="mt-3 mx-auto max-w-md rounded-[22px] border-[1.5px] bg-white p-4 space-y-2.5" style={{ borderColor: "var(--m-ink)" }}>
            <Bubble side="right">I need a graduation gift for my friend who loves football. Budget is $200.</Bubble>
            <Bubble side="left">Happy to help. Do you want something for game day, or something they can use all year?</Bubble>
            <Bubble side="right">Maybe gaming. He plays a lot of football games.</Bubble>
            <p className="text-center font-mono text-[10px] uppercase tracking-[0.14em] opacity-60">
              Goal and budget are clear. Intent is high enough.
            </p>
            <div className="lab-pop rounded-2xl border-[1.5px] p-3" style={{ borderColor: "var(--m-ink)", animationDelay: "0.35s" }}>
              <div className="flex items-center justify-between">
                <span className="rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em]" style={{ background: "var(--m-ink)", color: "var(--m-bg)" }}>
                  Sponsored
                </span>
                <span className="text-[11px] opacity-60">Example advertiser</span>
              </div>
              <div className="mt-2 grid grid-cols-[84px_1fr] gap-3">
                <div className="lab-placeholder grid place-items-center rounded-xl border-[1.5px] border-dashed text-center" style={{ borderColor: "var(--m-ink)", background: "var(--m-accent)" }}>
                  <span className="px-1 font-mono text-[9px] uppercase leading-tight tracking-wider">Product image</span>
                </div>
                <div>
                  <p className="font-serif text-[17px] font-semibold leading-tight">Game day, any day</p>
                  <p className="mt-1 text-[13px] leading-snug opacity-80">Football video games and gaming gear that fit a $200 gift budget.</p>
                  <button type="button" disabled className="mt-2 rounded-full px-3 py-1 text-[12px] font-medium" style={{ background: "var(--m-ink)", color: "var(--m-bg)" }}>
                    See gaming gifts
                  </button>
                </div>
              </div>
            </div>
          </div>
          <p className="mt-3 text-center text-[12px] opacity-70">
            Reconstructed concept. Not a real Shapes response, and not an ad served by Koah.
          </p>
        </div>
      )}
    </div>
  );
};

const Chip = ({ children }: { children: string }) => (
  <span className="inline-block rounded-full border-[1.5px] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em]" style={{ borderColor: "var(--m-ink)" }}>
    {children}
  </span>
);

const Bubble = ({ side, children }: { side: "left" | "right"; children: string }) => (
  <div className={`flex ${side === "right" ? "justify-end" : "justify-start"}`}>
    <p
      className="max-w-[85%] rounded-2xl px-3 py-1.5 text-[13px] leading-snug"
      style={{ background: side === "right" ? "var(--m-accent)" : "var(--m-soft)", border: "1.5px solid var(--m-ink)" }}
    >
      {children}
    </p>
  </div>
);

export default ShapesDemo;
