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
    title: "0 to 1 yoga platform",
    result: "+40% traffic, 20% fewer funnel drop-offs",
    detail: "Dug into HubSpot funnels and ran lean experiments with a 4-person team.",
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

const Arrow = () => (
  <svg viewBox="0 0 90 20" className="w-[90px] h-5" aria-hidden="true">
    <g stroke="#222" strokeWidth="2.4" strokeLinecap="round" fill="none" filter="url(#pencil)">
      <path d="M4 10 H 84" />
      <path d="M74 4 L 86 10 L 74 16" fill="#222" />
      <path d="M4 10 L 0 4 M4 10 L 0 16 M10 10 L 6 4 M10 10 L 6 16" stroke="var(--strava)" />
    </g>
  </svg>
);

const Projects = () => {
  const { ref, inView } = useInView<HTMLDivElement>(0.35);
  const [phase, setPhase] = useState<0 | 1 | 2 | 3>(0); // 0 aiming, 1 flying, 2 hit, 3 board written

  useEffect(() => {
    if (!inView) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setPhase(3);
      return;
    }
    const t1 = setTimeout(() => setPhase(1), 700);
    const t2 = setTimeout(() => setPhase(2), 1250);
    const t3 = setTimeout(() => setPhase(3), 1550);
    return () => [t1, t2, t3].forEach(clearTimeout);
  }, [inView]);

  return (
    <section id="projects" className="py-20 md:py-28 bg-neutral-50/60 border-y border-neutral-200">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <SectionTitle kicker="aim, shoot, ship" title="things I've built" />

        <div ref={ref} className="relative md:grid md:grid-cols-[180px_1fr] md:gap-[110px] items-start">
          {/* archer */}
          <div className="hidden md:block w-[180px] h-[250px] relative">
            <Archer released={phase >= 1} />
            <p className="absolute -bottom-8 left-0 font-hand text-xl text-neutral-500 whitespace-nowrap">that's me, aiming high</p>
          </div>

          {/* flying arrow (desktop only). String hand at ~(81, 92); target center at ~(336, 46). */}
          <div
            className="hidden md:block absolute pointer-events-none z-20"
            style={{
              left: 0,
              top: 82,
              transform:
                phase === 0
                  ? "translate(77px, 0)"
                  : phase === 1
                    ? "translate(205px, -40px) rotate(-14deg)"
                    : "translate(250px, -46px) rotate(-10deg)",
              transition:
                phase === 1
                  ? "transform 0.55s cubic-bezier(.2,.7,.4,1)"
                  : "transform 0.25s ease-in",
              opacity: inView ? 1 : 0,
            }}
          >
            <Arrow />
          </div>

          {/* whiteboard */}
          <div className={phase === 2 ? "animate-[board-thunk_0.3s_ease-out]" : ""} style={{ transformOrigin: "50% 100%" }}>
            <div className="relative bg-white border-[10px] border-neutral-300 rounded-md shadow-[0_10px_30px_rgba(0,0,0,0.08)] p-6 md:p-10 min-h-[360px]">
              {/* target the arrow hits */}
              <svg viewBox="0 0 60 60" className="hidden md:block absolute left-3 top-3 w-12 h-12" aria-hidden="true">
                <g fill="none" stroke="var(--strava)" strokeWidth="2.5" filter="url(#pencil)">
                  <circle cx="30" cy="30" r="26" />
                  <circle cx="30" cy="30" r="15" />
                  <circle cx="30" cy="30" r="5" fill="var(--strava)" />
                </g>
              </svg>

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
