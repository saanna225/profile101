import type { CSSProperties } from "react";
import type { LabModule } from "./types";
import { Illustration } from "./illustrations";

const SPAN: Record<LabModule["span"], string> = {
  12: "md:col-span-12",
  7: "md:col-span-7",
  5: "md:col-span-5",
};

const INVITE: Record<string, string> = {
  "product-intelligence": "See the conversation and the ad side by side",
  "developer-lab": "Try the eligibility simulator",
  community: "Read the community notes",
  partnerships: "See the hypothesis",
  growth: "See the experiments I would run",
  "wait-time": "Move the slider and watch the placement",
};

interface Props {
  modules: LabModule[];
  animate: boolean;
  onOpen: (index: number, rect: DOMRect) => void;
}

/** Asymmetric 12 column grid. One card per module. Each card is a real button. */
const BentoGrid = ({ modules, animate, onOpen }: Props) => (
  <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
    {modules.map((m, i) => {
      const wide = m.span === 12;
      return (
        <button
          key={m.id}
          type="button"
          data-lab-card={m.id}
          onClick={(e) => onOpen(i, e.currentTarget.getBoundingClientRect())}
          aria-haspopup="dialog"
          className={`lab-card group relative overflow-hidden rounded-[26px] border-[1.5px] p-4 text-left transition-transform duration-300 hover:-translate-y-1 focus-visible:-translate-y-1 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 md:p-5 ${SPAN[m.span]}`}
          style={
            {
              background: m.palette.bg,
              color: m.palette.ink,
              borderColor: m.palette.ink,
              outlineColor: m.palette.ink,
              ["--m-ink" as string]: m.palette.ink,
              ["--m-accent" as string]: m.palette.accent,
            } as CSSProperties
          }
        >
          <div className={`grid gap-5 ${wide ? "md:grid-cols-[1.1fr_1fr] md:items-center" : ""}`}>
            <div className={wide ? "" : "order-2"}>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] opacity-70">
                {String(i + 1).padStart(2, "0")} · {m.label}
              </p>
              <h3 className={`mt-2 font-serif font-semibold leading-[1.05] ${wide ? "text-3xl md:text-4xl" : "text-2xl"}`}>{m.headline}</h3>
              <p className="mt-3 max-w-md text-[15px] leading-snug opacity-80">{m.summary}</p>
              <div className="mt-5 flex items-center justify-between gap-3">
                <span className="lab-invite font-hand text-xl leading-none">{INVITE[m.id] ?? "Open this module"}</span>
                <span
                  aria-hidden="true"
                  className="lab-arrow grid h-10 w-10 shrink-0 place-items-center rounded-full border-[1.5px] text-lg"
                  style={{ borderColor: m.palette.ink, background: m.palette.accent }}
                >
                  ↗
                </span>
              </div>
            </div>
            <div className={wide ? "" : "order-1"}>
              <Illustration name={m.illustration} p={m.palette} animate={animate} />
            </div>
          </div>
        </button>
      );
    })}
  </div>
);

export default BentoGrid;
