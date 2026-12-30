import { useState } from "react";
import "./gtm-lab.css";
import Turntable, { type Disc } from "./Turntable";
import BentoGrid from "./BentoGrid";
import FeaturedVideo from "./FeaturedVideo";
import ModuleOverlay from "./ModuleOverlay";
import { useReducedMotion } from "./useReducedMotion";
import { koahShapes } from "./experiments/koahShapes";
import { composio } from "./experiments/composio";
import type { Experiment } from "./types";

/** Add future experiments here. Each gets its own playable disc. */
const EXPERIMENTS: Experiment[] = [koahShapes, composio];

const GtmLab = () => {
  const reduced = useReducedMotion();
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const [origin, setOrigin] = useState<DOMRect | null>(null);

  const experiment = EXPERIMENTS.find((e) => e.id === playingId) ?? null;

  const discs: Disc[] = EXPERIMENTS.map((e) => ({ id: e.id, label: e.number, title: e.companies.join(" × "), color: e.palette.amber }));
  if (discs.length === 1) {
    discs.push({ id: "next", label: "NEXT", title: "Next experiment", color: "#F3F0E7", empty: true });
  }

  const selectExperiment = (id: string | null) => {
    setActive(null);
    setOrigin(null);
    setPlayingId(id);
  };

  const btn =
    "rounded-full font-mono text-[12px] uppercase tracking-[0.14em] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[#172D4B]";

  return (
    <section id="lab" aria-labelledby="lab-title" className="gtm-lab relative mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#172D4B]/70">Build. Listen. Grow. / Field notes</p>
      <h2 id="lab-title" className="mt-3 font-serif text-5xl font-semibold leading-none text-[#172D4B] md:text-7xl">
        The GTM Lab.
      </h2>
      <p className="mt-4 max-w-xl text-lg text-[#172D4B]/80">Exploring products. Listening to communities. Engineering growth.</p>

      <div className="mt-12 grid gap-14 lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)] lg:items-start lg:gap-12">
        <div className="lg:sticky lg:top-24">
          <Turntable
            discs={discs}
            playingId={playingId}
            reduced={reduced}
            onPlay={selectExperiment}
            onStop={() => selectExperiment(null)}
          />
          <p className="mt-14 text-center font-hand text-2xl text-[#172D4B]">Curiosity goes in. Growth comes out.</p>
          <div role="group" aria-label="Choose an experiment" className="mt-4 flex flex-wrap items-center justify-center gap-3">
            {EXPERIMENTS.map((e) => (
              <button
                key={e.id}
                type="button"
                aria-pressed={playingId === e.id}
                onClick={() => selectExperiment(e.id)}
                className={`${btn} border-[1.5px] border-[#172D4B] px-4 py-2.5 transition-transform hover:-translate-y-0.5 ${playingId === e.id ? "bg-[#172D4B] text-[#F3F0E7]" : "text-[#172D4B] hover:bg-[#172D4B]/5"}`}
              >
                {e.number} · {e.companies.join(" × ")}
              </button>
            ))}
            {playingId && (
              <button
                type="button"
                onClick={() => selectExperiment(null)}
                className={`${btn} px-3 py-2 text-[#172D4B] underline underline-offset-4`}
              >
                Put the disc back
              </button>
            )}
          </div>
        </div>

        <div aria-live="polite">
          {experiment ? (
            <div key={experiment.id} className={reduced ? "" : "lab-rise"} style={{ animationDelay: reduced ? undefined : "0.45s" }}>
              <ExperimentHeader e={experiment} />
              {experiment.featuredVideo && <div className="mt-5"><FeaturedVideo video={experiment.featuredVideo} /></div>}
              {experiment.modules.length > 0 && <div className="mt-5">
                <BentoGrid
                  modules={experiment.modules}
                  animate={!reduced}
                  onOpen={(i, rect) => {
                    setOrigin(rect);
                    setActive(i);
                  }}
                />
              </div>}
            </div>
          ) : (
            <div className="grid min-h-[320px] place-items-center rounded-[26px] border-[1.5px] border-dashed border-[#172D4B]/40 p-8 text-center">
              <div>
                <p className="font-hand text-3xl text-[#172D4B]">Pick a disc and drop it on the gramophone.</p>
                <p className="mt-2 text-[15px] text-[#172D4B]/70">The experiment cards play here.</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {experiment && (
        <ModuleOverlay
          modules={experiment.modules}
          index={active}
          origin={origin}
          reduced={reduced}
          onIndex={setActive}
          onClose={() => {
            const id = active !== null ? experiment.modules[active]?.id : null;
            setActive(null);
            // Put keyboard focus back on the card that was opened.
            if (id) requestAnimationFrame(() => document.querySelector<HTMLElement>(`[data-lab-card="${id}"]`)?.focus({ preventScroll: true }));
          }}
        />
      )}
    </section>
  );
};

const ExperimentHeader = ({ e }: { e: Experiment }) => (
  <div className="rounded-[26px] border-[1.5px] border-[#172D4B] p-5 md:p-7" style={{ background: e.palette.cream, color: e.palette.navy }}>
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-[0.16em]">
      <span>Experiment {e.number}</span>
      <span aria-hidden="true">·</span>
      <span>{e.date}</span>
      <span aria-hidden="true">·</span>
      <span className="rounded-full px-2.5 py-0.5" style={{ background: e.palette.amber }}>
        {e.status}
      </span>
    </div>
    <h3 className="mt-4 font-serif text-2xl font-semibold leading-tight md:text-3xl">{e.title}</h3>
    <p className="mt-3 font-hand text-2xl md:text-3xl">{e.headline}</p>
    <p className="mt-4 max-w-2xl text-[15px] leading-relaxed opacity-85">{e.support}</p>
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
