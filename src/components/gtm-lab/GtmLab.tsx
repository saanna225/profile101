import { useCallback, useEffect, useRef, useState } from "react";
import "./gtm-lab.css";
import LabMachine, { type MachineStep } from "./LabMachine";
import BentoGrid from "./BentoGrid";
import ModuleOverlay from "./ModuleOverlay";
import { useReducedMotion } from "./useReducedMotion";
import { koahShapes } from "./experiments/koahShapes";
import type { Experiment } from "./types";

/** Add future experiments here. The machine shows the first one that is "active". */
const EXPERIMENTS: Experiment[] = [koahShapes];

const STATUS_TEXT: Record<MachineStep, string> = {
  0: "Ready to experiment.",
  1: "Power on.",
  2: "Brewing growth experiments.",
  3: "An experiment card is coming out.",
  4: "Experiment 001 is open. Choose a module below.",
};

const GtmLab = ({ experiment = EXPERIMENTS[0] }: { experiment?: Experiment }) => {
  const reduced = useReducedMotion();
  const [step, setStep] = useState<MachineStep>(0);
  const [active, setActive] = useState<number | null>(null);
  const [origin, setOrigin] = useState<DOMRect | null>(null);
  const timers = useRef<number[]>([]);
  const gridRef = useRef<HTMLDivElement>(null);
  const open = step === 4;

  const clear = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => clear, []);

  /** Power on, brew, card out, open the grid. About 1.6 seconds in total. */
  const start = useCallback(() => {
    if (step !== 0 && step !== 4) return;
    clear();
    if (reduced) {
      setStep(4);
      return;
    }
    setStep(1);
    timers.current = [
      window.setTimeout(() => setStep(2), 120),
      window.setTimeout(() => setStep(3), 800),
      window.setTimeout(() => setStep(4), 1500),
    ];
  }, [step, reduced]);

  const skip = useCallback(() => {
    clear();
    setStep(4);
  }, []);

  const reset = () => {
    clear();
    setActive(null);
    setStep(0);
  };


  return (
    <section id="lab" aria-labelledby="lab-title" className="gtm-lab relative mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#172D4B]/70">Build. Listen. Grow. / Field notes</p>
      <h2 id="lab-title" className="mt-3 font-serif text-5xl font-semibold leading-none text-[#172D4B] md:text-7xl">
        The GTM Lab.
      </h2>
      <p className="mt-4 max-w-xl text-lg text-[#172D4B]/80">Exploring products. Listening to communities. Engineering growth.</p>

      <div className="mt-10">
        <LabMachine step={step} experiment={experiment} onPower={start} onOpenCard={skip} />
      </div>

      <p className="mt-3 text-center font-hand text-2xl text-[#172D4B]">Curiosity goes in. Growth comes out.</p>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        {!open ? (
          <>
            <button
              type="button"
              onClick={start}
              disabled={step !== 0}
              className="rounded-full bg-[#172D4B] px-6 py-3 font-mono text-[12px] uppercase tracking-[0.14em] text-[#F3F0E7] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[#172D4B] disabled:opacity-50"
            >
              Start the machine
            </button>
            <button
              type="button"
              onClick={skip}
              className="rounded-full border-[1.5px] border-[#172D4B] px-5 py-3 font-mono text-[12px] uppercase tracking-[0.14em] text-[#172D4B] hover:bg-[#172D4B]/5 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[#172D4B]"
            >
              Skip, open experiment
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={reset}
            className="rounded-full border-[1.5px] border-[#172D4B] px-5 py-2.5 font-mono text-[12px] uppercase tracking-[0.14em] text-[#172D4B] hover:bg-[#172D4B]/5 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[#172D4B]"
          >
            Run the machine again
          </button>
        )}
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {STATUS_TEXT[step]}
      </p>

      {/* The grid opens beneath the machine. When closed it is hidden from everyone, including screen readers. */}
      <div
        className="grid"
        style={{
          gridTemplateRows: open ? "1fr" : "0fr",
          transition: reduced ? "none" : "grid-template-rows 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)",
        }}
      >
        <div className="overflow-hidden" style={{ visibility: open ? "visible" : "hidden" }} aria-hidden={!open} ref={gridRef}>
          <div className="pt-16">
            <ExperimentHeader e={experiment} />
            <div className="mt-10">
              <BentoGrid
                modules={experiment.modules}
                animate={!reduced}
                onOpen={(i, rect) => {
                  setOrigin(rect);
                  setActive(i);
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <ModuleOverlay
        modules={experiment.modules}
        index={active}
        origin={origin}
        reduced={reduced}
        onIndex={setActive}
        onClose={() => {
          const id = active !== null ? experiment.modules[active].id : null;
          setActive(null);
          // Put keyboard focus back on the card that was opened.
          if (id) requestAnimationFrame(() => document.querySelector<HTMLElement>(`[data-lab-card="${id}"]`)?.focus({ preventScroll: true }));
        }}
      />
    </section>
  );
};

const ExperimentHeader = ({ e }: { e: Experiment }) => (
  <div className="rounded-[26px] border-[1.5px] border-[#172D4B] p-6 md:p-10" style={{ background: e.palette.cream, color: e.palette.navy }}>
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-[0.16em]">
      <span>Experiment {e.number}</span>
      <span aria-hidden="true">·</span>
      <span>{e.date}</span>
      <span aria-hidden="true">·</span>
      <span className="rounded-full px-2.5 py-0.5" style={{ background: e.palette.amber }}>
        {e.status}
      </span>
    </div>
    <h3 className="mt-4 font-serif text-3xl font-semibold leading-tight md:text-5xl">{e.title}</h3>
    <p className="mt-3 font-hand text-3xl md:text-4xl">{e.headline}</p>
    <p className="mt-4 max-w-2xl text-[17px] leading-relaxed opacity-85">{e.support}</p>
    <ul className="mt-5 flex flex-wrap gap-2">
      {e.tags.map((t) => (
        <li key={t} className="rounded-full border-[1.5px] px-3 py-1 text-[13px]" style={{ borderColor: e.palette.navy }}>
          {t}
        </li>
      ))}
    </ul>
    <p className="mt-5 text-[13px] opacity-75">{e.disclaimer}</p>
  </div>
);

export default GtmLab;
