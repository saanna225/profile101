import { useEffect, useState } from "react";
import { Reveal, SectionTitle, useInView } from "./shared";

const projects = [
  {
    title: "Outbound agent",
    stack: "n8n + MCP",
    color: "#1f3fbf",
    points: [
      "Scrapes competitors and defines ICPs on its own",
      "Writes 100+ personalized outreach emails a week",
      "QA checks built in to cut hallucinations",
    ],
  },
  {
    title: "Distributed multi-GPU training",
    stack: "Docker + CI/CD",
    color: "#c0262d",
    points: ["5.2x faster convergence", "65% fewer inter-GPU bottlenecks"],
  },
  {
    title: "EEG-based ML app",
    stack: "React + TypeScript + ML",
    color: "#1b7a43",
    points: [
      "Uses EEG data in an ML model for schizophrenia detection",
      "Published at ICCNT (IEEE India)",
    ],
  },
];

const olderPages = [
  {
    title: "RAG chatbot for researchers",
    result: "50+ researchers, 90% precision, 70% fewer manual searches",
    detail: "Containerized OpenAI + FAISS with FastAPI so it could scale.",
  },
  {
    title: "GenAI sentiment analysis at Nestlé",
    result: "60% customer retention through A/B experiments",
    detail: "Led a 5-person team, worked with UI/UX and demoed to stakeholders.",
  },
  {
    title: "Hiwonder xArm robot",
    result: "Demonstrated Hanoi tower calibration within a limited workspace",
    detail: "Currently exploring vision transformers for enhanced color analysis.",
  },
];

/** Stickman with a bow. `released` flips the pose after the shot. */
const Archer = ({ released }: { released: boolean }) => (
  <svg viewBox="0 0 160 220" className="w-full h-full" aria-hidden="true">
    <g fill="none" stroke="#222" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" filter="url(#pencil)">
      <circle cx="58" cy="40" r="17" />
      <path d="M52 37 h1 M62 37 h1" strokeWidth="4" />
      <path d="M53 47 q 5 4 10 0" strokeWidth="2" />
      <path d="M58 57 L 56 135" />
      <path d="M56 135 L 34 205 M56 135 L 82 205" />
      {/* front arm holding the bow */}
      <path d="M57 78 L 118 82" />
      {/* bow */}
      <path d="M112 26 Q 150 82 112 138" strokeWidth="3.2" />
      {/* string + pulling arm */}
      <g style={{ transition: "all 0.15s ease-out" }}>
        <path
          d={released ? "M112 26 L 112 138" : "M112 26 L 72 82 L 112 138"}
          strokeWidth="1.4"
          style={{ transition: "d 0.15s ease-out" }}
        />
        <path d={released ? "M57 80 L 84 92 L 100 84" : "M57 80 L 66 92 L 72 82"} style={{ transition: "d 0.2s ease-out" }} />
      </g>
    </g>
  </svg>
);

/** Arrow. When `stuck`, the head is buried in the board so only the shaft shows. */
const Arrow = ({ stuck }: { stuck: boolean }) => (
  <svg viewBox="0 0 90 20" className="w-[90px] h-5 overflow-visible" aria-hidden="true">
    <g stroke="#222" strokeWidth="2.4" strokeLinecap="round" fill="none" filter="url(#pencil)">
      <path d={stuck ? "M4 10 H 86" : "M4 10 H 84"} />
      {!stuck && <path d="M74 4 L 86 10 L 74 16" fill="#222" />}
      <path d="M4 10 L 0 4 M4 10 L 0 16 M10 10 L 6 4 M10 10 L 6 16" stroke="var(--strava)" />
    </g>
  </svg>
);

const Projects = () => {
  const { ref, inView } = useInView<HTMLDivElement>(0.35);
  const [phase, setPhase] = useState<0 | 1 | 2 | 3>(0); // 0 aiming, 1 flying, 2 hit, 3 board written
  const [shot, setShot] = useState(0); // bump to shoot again

  useEffect(() => {
    if (!inView) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce && shot === 0) {
      setPhase(3);
      return;
    }
    setPhase(0);
    const t1 = setTimeout(() => setPhase(1), 700);
    const t2 = setTimeout(() => setPhase(2), 1200);
    const t3 = setTimeout(() => setPhase((p) => (p < 3 ? 3 : p)), 1500);
    return () => [t1, t2, t3].forEach(clearTimeout);
  }, [inView, shot]);

  const shootAgain = () => setShot((n) => n + 1);

  return (
    <section id="projects" className="py-20 md:py-28 bg-neutral-50/60 border-y border-neutral-200">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <SectionTitle kicker="aim, shoot, ship" title="things I've built" />

        <div ref={ref} className="relative md:grid md:grid-cols-[180px_1fr] md:gap-[110px] items-start">
          {/* archer */}
          <button
            type="button"
            onClick={shootAgain}
            aria-label="Shoot the arrow again"
            className="hidden md:block w-[180px] h-[250px] relative text-left cursor-crosshair"
          >
            <Archer released={phase >= 1} />
            <span className="absolute -bottom-8 left-0 font-hand text-xl text-neutral-500 whitespace-nowrap">
              that's me, aiming high
            </span>
            <span className="absolute -bottom-14 left-0 font-hand text-lg text-neutral-400 whitespace-nowrap">
              (click me to shoot again)
            </span>
          </button>

          {/* the arrow (desktop only). It pivots on its tip, so after the hit it quivers in place.
              String hand at ~(81, 92); target center at ~(336, 46). */}
          <div
            key={shot}
            className="hidden md:block absolute left-0 top-0 pointer-events-none z-20"
            style={{
              transformOrigin: "86px 10px",
              transform: phase === 0 ? "translate(81px, 82px)" : "translate(250px, 36px) rotate(-8deg)",
              animation:
                phase === 1
                  ? "arrow-fly 0.5s cubic-bezier(.3,.05,.6,1) forwards"
                  : phase >= 2
                    ? "arrow-quiver 0.7s ease-out"
                    : "none",
              opacity: inView ? 1 : 0,
            }}
          >
            <Arrow stuck={phase >= 2} />
          </div>

          {/* whiteboard */}
          <div
            key={`board-${shot}`}
            className={phase >= 2 ? "animate-[board-thunk_0.45s_ease-out]" : ""}
            style={{ transformOrigin: "50% 100%" }}
          >
            <div className="relative bg-white border-[10px] border-neutral-300 rounded-md shadow-[0_10px_30px_rgba(0,0,0,0.08)] p-6 md:p-10 min-h-[360px]">
              {/* target the arrow hits */}
              <svg viewBox="0 0 60 60" className="hidden md:block absolute left-3 top-3 w-12 h-12" aria-hidden="true">
                <g fill="none" stroke="var(--strava)" strokeWidth="2.5" filter="url(#pencil)">
                  <circle cx="30" cy="30" r="26" />
                  <circle cx="30" cy="30" r="15" />
                  <circle cx="30" cy="30" r="5" fill="var(--strava)" />
                </g>
              </svg>
              {/* impact: crack lines, a dent and a "thunk!" */}
              {phase >= 2 && (
                <>
                  <svg
                    viewBox="0 0 100 100"
                    className="hidden md:block absolute -left-5 -top-5 w-[104px] h-[104px] pointer-events-none impact-burst"
                    aria-hidden="true"
                  >
                    <g stroke="#222" strokeWidth="1.6" strokeLinecap="round" fill="none" filter="url(#pencil)">
                      <path d="M50 50 L 62 41 L 70 44 M50 50 L 58 62 L 56 72 M50 50 L 41 60 M50 50 L 44 38 L 46 30" strokeOpacity="0.55" />
                      <path d="M78 22 l 8 -8 M84 36 l 11 -3 M30 14 l -5 -9 M86 56 l 10 4" stroke="var(--strava)" />
                    </g>
                    <circle cx="50" cy="50" r="3.5" fill="#222" />
                  </svg>
                  <span className="hidden md:block absolute left-[64px] -top-[42px] font-hand text-3xl font-bold text-strava rotate-[-8deg] pop-in">
                    thunk!
                  </span>
                </>
              )}

              <h3
                className={`font-hand text-4xl md:text-5xl font-bold text-neutral-900 md:pl-14 transition-opacity duration-500 ${
                  phase >= 3 ? "opacity-100" : "opacity-0"
                }`}
              >
                projects so far
              </h3>

              <div className="mt-6 grid gap-7 md:grid-cols-3">
                {projects.map((p, i) => (
                  <div
                    key={p.title}
                    className={phase >= 3 ? "pop-in" : "opacity-0"}
                    style={{ animationDelay: `${250 + i * 350}ms` }}
                  >
                    <p className="font-hand text-3xl font-bold leading-none" style={{ color: p.color }}>
                      {p.title}
                    </p>
                    <p className="font-hand text-xl text-neutral-500 mt-1">{p.stack}</p>
                    <ul className="mt-3 space-y-1.5 text-[15px] text-neutral-800">
                      {p.points.map((pt) => (
                        <li key={pt} className="flex gap-2">
                          <span style={{ color: p.color }}>✓</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              {/* marker tray */}
              <div className="absolute -bottom-[22px] left-1/2 -translate-x-1/2 w-2/3 h-3 bg-neutral-300 rounded-b" />
            </div>
          </div>
        </div>

        {/* older notebook pages */}
        <div className="mt-24">
          <p className="font-hand text-3xl text-neutral-700 mb-6">earlier pages from the notebook</p>
          <div className="grid md:grid-cols-3 gap-6">
            {olderPages.map((pg, i) => (
              <Reveal key={pg.title} delay={i * 120}>
                <article
                  className="relative h-full bg-white border border-neutral-200 pl-10 pr-5 pt-[28px] pb-[28px] shadow-sm"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, transparent 26px, rgba(220,60,60,0.35) 26px, rgba(220,60,60,0.35) 27px, transparent 27px), repeating-linear-gradient(to bottom, transparent 0, transparent 27px, rgba(70,110,200,0.15) 27px, rgba(70,110,200,0.15) 28px)",
                    backgroundPosition: "0 0, 0 1px",
                  }}
                >
                  <h4 className="font-hand text-[26px] font-bold text-neutral-900 leading-[28px]">{pg.title}</h4>
                  <p className="font-medium text-neutral-900 text-[15px] leading-[28px]">{pg.result}</p>
                  <p className="text-sm text-neutral-600 leading-[28px]">{pg.detail}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
