import { SectionTitle, useInView } from "./shared";

// Points the route passes through (viewBox 1000 x 420). Pins sit exactly on these.
const pins = [
  { x: 60, y: 340, short: "start", label: "2 months ago", pos: "below" },
  { x: 220, y: 250, short: "6 events", label: "in just 3 weeks", pos: "above" },
  { x: 400, y: 300, short: "400+ devs", label: "joined in one week", pos: "below" },
  { x: 560, y: 150, short: "30 creators", label: "in-house program", pos: "above" },
  { x: 760, y: 220, short: "+6% signups", label: "from creator codes", pos: "below" },
  { x: 930, y: 80, short: "2 partnerships", label: "closed", pos: "left" },
];

const route =
  "M60 340 C 120 300, 160 240, 220 250 S 340 330, 400 300 S 500 150, 560 150 S 700 240, 760 220 S 880 90, 930 80";

const stats = [
  { value: "6", unit: "events" },
  { value: "400+", unit: "developers" },
  { value: "30", unit: "creators" },
  { value: "2", unit: "partnerships" },
];

const segments = [
  { name: "Event sprint", detail: "A hackathon, private dinners and small community workshops", result: "6 events / 3 weeks", pr: true },
  { name: "Developer pull", detail: "Developers from across the US signed up", result: "400+ in 1 week", pr: true },
  { name: "Creator program", detail: "Built the in-house creator group from scratch", result: "30 creators", pr: false },
  { name: "Signup lift", detail: "Tracked through creator signup codes", result: "+6% signups", pr: false },
  { name: "Partnerships", detail: "From first email to signed", result: "2 closed", pr: true },
];

const NumbersRun = () => {
  const { ref, inView } = useInView<HTMLDivElement>(0.3);

  return (
    <section id="numbers" className="py-20 md:py-28 bg-neutral-50/60 border-y border-neutral-200">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <SectionTitle kicker="I track everything, so here's my last run" title="the numbers" />

        <div ref={ref} className="bg-white border border-neutral-200 rounded-xl shadow-sm overflow-hidden">
          {/* activity header */}
          <div className="p-5 md:p-7 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-neutral-900 text-white grid place-items-center font-hand text-xl">SD</div>
              <div>
                <p className="text-sm text-neutral-500">Sahana Diwakar · last 2 months · San Francisco</p>
                <h3 className="text-xl md:text-2xl font-bold text-neutral-900">Community growth run</h3>
              </div>
            </div>
            <dl className="grid grid-cols-4 gap-4 md:gap-10">
              {stats.map((s) => (
                <div key={s.unit}>
                  <dt className="text-xs text-neutral-500">{s.unit}</dt>
                  <dd className="text-2xl md:text-3xl font-bold text-neutral-900 tabular-nums">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* map */}
          <div className="relative paper-grid border-t border-neutral-200 aspect-[1000/420]">
            <svg viewBox="0 0 1000 420" className="absolute inset-0 w-full h-full" aria-hidden="true">
              {/* contour lines */}
              <g fill="none" stroke="#000" strokeOpacity="0.08" strokeWidth="1.2" filter="url(#pencil)">
                <ellipse cx="300" cy="180" rx="220" ry="110" />
                <ellipse cx="300" cy="180" rx="150" ry="70" />
                <ellipse cx="300" cy="180" rx="70" ry="30" />
                <ellipse cx="780" cy="300" rx="200" ry="90" />
                <ellipse cx="780" cy="300" rx="120" ry="50" />
                <path d="M0 400 C 200 360, 420 410, 620 380 S 900 340, 1000 360" />
              </g>
              {/* pencil ghost of the route */}
              <path d={route} fill="none" stroke="#bbb" strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" />
              {/* the run itself */}
              <path
                d={route}
                fill="none"
                stroke="var(--strava)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                style={{
                  strokeDasharray: 1,
                  strokeDashoffset: 1,
                  animation: inView ? "draw 2.6s ease-in-out forwards" : "none",
                }}
              />
              {/* finish flag */}
              <g transform="translate(930 80)">
                <path d="M0 0 V -46" stroke="#222" strokeWidth="2" />
                <g transform="translate(0 -46)">
                  {[0, 1, 2].map((r) =>
                    [0, 1, 2, 3].map((c) => (
                      <rect key={`${r}${c}`} x={c * 7} y={r * 7} width="7" height="7" fill={(r + c) % 2 ? "#fff" : "#222"} stroke="#222" strokeWidth="0.6" />
                    )),
                  )}
                </g>
              </g>
            </svg>

            {/* pins + labels */}
            {pins.map((p, i) => (
              <div
                key={p.short}
                className="absolute"
                style={{
                  left: `${(p.x / 1000) * 100}%`,
                  top: `${(p.y / 420) * 100}%`,
                  opacity: inView ? undefined : 0,
                }}
              >
                <div
                  className={inView ? "pop-in" : ""}
                  style={{ animationDelay: `${300 + i * 400}ms` }}
                >
                  <span
                    className={`block -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] ${
                      i === 0 ? "w-3 h-3 md:w-4 md:h-4 bg-white border-[var(--strava)]" : "w-3.5 h-3.5 md:w-5 md:h-5 border-2 md:border-[3px] bg-white border-neutral-900"
                    }`}
                  />
                  {i > 0 && (
                    <div
                      className={`hidden md:block absolute whitespace-nowrap bg-white/85 rounded px-1.5 py-0.5 ${
                        p.pos === "above"
                          ? "bottom-5 -translate-x-1/2"
                          : p.pos === "below"
                            ? "top-4 -translate-x-1/2"
                            : "right-6 -top-6 text-right"
                      }`}
                    >
                      <p className="font-hand text-2xl font-bold leading-none text-neutral-900">{p.short}</p>
                      <p className="font-hand text-lg leading-tight text-neutral-500">{p.label}</p>
                    </div>
                  )}
                  {i > 0 && (
                    <span className="md:hidden absolute -top-9 -translate-x-1/2 font-hand text-lg leading-none font-bold text-neutral-900">
                      {i}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* segments */}
          <div className="border-t border-neutral-200 p-5 md:p-7">
            <p className="text-xs uppercase tracking-wider text-neutral-500 mb-3">segments</p>
            <ol className="divide-y divide-neutral-100">
              {segments.map((s, i) => (
                <li key={s.name} className="py-3 grid grid-cols-[1.5rem_1fr] md:grid-cols-[1.5rem_1fr_auto] gap-x-3 gap-y-1 items-baseline">
                  <span className="text-sm text-neutral-400 tabular-nums">{i + 1}</span>
                  <div>
                    <p className="font-medium text-neutral-900 flex items-center gap-2">
                      {s.name}
                      {s.pr && (
                        <span className="text-[10px] font-bold tracking-wide px-1.5 py-0.5 rounded bg-[var(--strava)] text-white">
                          PR
                        </span>
                      )}
                    </p>
                    <p className="text-sm text-neutral-500">{s.detail}</p>
                  </div>
                  <span className="col-start-2 md:col-start-auto font-bold text-neutral-900 tabular-nums md:text-right">{s.result}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NumbersRun;
