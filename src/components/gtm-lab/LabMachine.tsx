import type { Experiment } from "./types";

/**
 * The GTM Lab Machine: a retro lab contraption drawn in SVG, animated with CSS.
 *
 * step 0  idle: liquid bubbles, fumes rise, "Ready to experiment"
 * step 1  power on
 * step 2  liquid travels through the pipes, display says "Brewing growth experiments..."
 * step 3  an experiment card slides out of the output slot
 * step 4  done: the bento grid is open
 */
export type MachineStep = 0 | 1 | 2 | 3 | 4;

interface Props {
  step: MachineStep;
  experiment: Pick<Experiment, "number" | "title" | "headline">;
  onPower: () => void;
  onOpenCard: () => void;
}

const SCREEN_TEXT: Record<"idle" | "brew" | "done", [string, string]> = {
  idle: ["Ready to", "experiment"],
  brew: ["Brewing growth", "experiments..."],
  done: ["Experiment 001", "is ready"],
};

const PIPE_1 = "M600 138 V 180 H 503";
const PIPE_2 = "M470 242 V 302 H 380 V 348";

// The viewBox is 760 x 550 and starts at y = -50, so these turn SVG units into percentages.
const pctX = (x: number) => `${(x / 760) * 100}%`;
const pctY = (y: number) => `${((y + 50) / 550) * 100}%`;

const LabMachine = ({ step, experiment, onPower, onOpenCard }: Props) => {
  const on = step >= 1;
  const brewing = step >= 2 && step <= 3;
  const done = step === 4;
  const cardOut = step >= 3;
  const [line1, line2] = SCREEN_TEXT[done ? "done" : on ? "brew" : "idle"];

  return (
    <div
      className={`lab-machine relative mx-auto w-full max-w-[860px] select-none ${on ? "is-on" : ""}`}
      style={{ containerType: "inline-size", aspectRatio: "760 / 550" }}
    >
      <svg viewBox="0 -50 760 550" className="absolute inset-0 w-full h-full overflow-visible" aria-hidden="true">
        <defs>
          <clipPath id="lab-tube-clip">
            <path d="M572 24 V 100 a28 28 0 0 0 56 0 V 24 Z" />
          </clipPath>
          <clipPath id="lab-chamber-clip">
            <circle cx="470" cy="200" r="36" />
          </clipPath>
          <filter id="lab-soft" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
        </defs>

        {/* ground line */}
        <path d="M20 398 H 740" stroke="#172D4B" strokeWidth="2" strokeDasharray="2 8" strokeLinecap="round" opacity="0.4" />

        {/* feet */}
        <rect x="96" y="368" width="56" height="26" rx="8" fill="#172D4B" />
        <rect x="608" y="368" width="56" height="26" rx="8" fill="#172D4B" />

        {/* body */}
        <rect x="40" y="120" width="680" height="252" rx="30" fill="#C5D9F5" stroke="#172D4B" strokeWidth="3.5" filter="url(#pencil)" />
        <rect x="52" y="132" width="656" height="228" rx="22" fill="none" stroke="#172D4B" strokeWidth="1.5" opacity="0.25" />
        {[[60, 140], [700, 140], [60, 352], [700, 352]].map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="4.5" fill="#F3F0E7" stroke="#172D4B" strokeWidth="1.5" />
            <path d={`M${x - 2.5} ${y - 2.5} l5 5`} stroke="#172D4B" strokeWidth="1.2" />
          </g>
        ))}

        {/* screen */}
        <rect x="62" y="146" width="330" height="118" rx="14" fill="#172D4B" stroke="#172D4B" strokeWidth="3" />
        <rect
          x="70"
          y="154"
          width="314"
          height="102"
          rx="9"
          fill={on ? "#1d3a60" : "#142640"}
          stroke="#EBC68B"
          strokeOpacity={on ? 0.7 : 0.3}
          strokeWidth="1.5"
          style={{ transition: "fill 0.4s, stroke-opacity 0.4s" }}
        />
        <text x="88" y="180" fontFamily="IBM Plex Mono, monospace" fontSize="14" letterSpacing="2.2" fill="#EBC68B">
          GTM LAB MACHINE
        </text>
        <text x="88" y="214" fontFamily="IBM Plex Mono, monospace" fontSize="24" fontWeight="500" fill="#F3F0E7">
          {line1}
        </text>
        <text x="88" y="243" fontFamily="IBM Plex Mono, monospace" fontSize="24" fontWeight="500" fill="#F3F0E7">
          {line2}
          <tspan className="lab-cursor" fill="#EBC68B">
            _
          </tspan>
        </text>

        {/* mixing chamber */}
        <circle cx="470" cy="200" r="42" fill="#F3F0E7" stroke="#172D4B" strokeWidth="3" />
        <g clipPath="url(#lab-chamber-clip)">
          <rect x="430" y="160" width="80" height="80" fill="#fff" opacity="0.6" />
          <g style={{ transform: `translateY(${brewing || done ? 0 : 46}px)`, transition: "transform 0.9s ease-out" }}>
            <rect x="430" y="196" width="80" height="50" fill="#8FCBA5" />
            <path className="lab-wave" d="M410 196 q10 -7 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 V 246 H 410 Z" fill="#8FCBA5" />
          </g>
        </g>
        <circle cx="470" cy="200" r="36" fill="none" stroke="#172D4B" strokeWidth="1.5" opacity="0.35" />
        <path d="M446 180 a30 30 0 0 1 14 -10" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.8" />

        {/* pipes: dark outline, then the liquid inside */}
        {[PIPE_1, PIPE_2].map((d) => (
          <g key={d} fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d={d} stroke="#172D4B" strokeWidth="15" />
            <path d={d} stroke={brewing || done ? "#8FCBA5" : "#F3F0E7"} strokeWidth="8" style={{ transition: "stroke 0.4s" }} />
          </g>
        ))}
        {brewing &&
          [0, 1, 2].map((i) => (
            <g key={`b1-${i}`}>
              <circle r="3.5" fill="#fff" stroke="#172D4B" strokeWidth="1.2">
                <animateMotion dur="0.9s" begin={`${i * 0.22}s`} repeatCount="indefinite" path={PIPE_1} />
              </circle>
              <circle r="3.5" fill="#fff" stroke="#172D4B" strokeWidth="1.2">
                <animateMotion dur="1.1s" begin={`${0.3 + i * 0.28}s`} repeatCount="indefinite" path={PIPE_2} />
              </circle>
            </g>
          ))}

        {/* indicators */}
        {[
          { x: 204, c: "#EBC68B", blink: true },
          { x: 230, c: "#8FCBA5", blink: false },
          { x: 256, c: "#E4DCEE", blink: true },
        ].map((l, i) => (
          <g key={l.x}>
            <circle cx={l.x} cy="306" r="8" fill="#F3F0E7" stroke="#172D4B" strokeWidth="2" />
            <circle
              cx={l.x}
              cy="306"
              r="5"
              fill={l.c}
              className={l.blink || on ? "lab-led" : ""}
              style={{ animationDelay: `${i * 0.5}s`, opacity: on || l.blink ? undefined : 0.3 }}
            />
          </g>
        ))}
        <text x="204" y="334" fontFamily="IBM Plex Mono, monospace" fontSize="11" letterSpacing="1.6" fill="#172D4B" opacity="0.7">
          BUILD · LISTEN · GROW
        </text>

        {/* cog */}
        <g transform="translate(600 275)">
          <circle r="22" fill="none" stroke="#172D4B" strokeWidth="9" strokeDasharray="7 6.9" className={`lab-cog ${on ? "is-fast" : ""}`} />
          <circle r="16" fill="#F3F0E7" stroke="#172D4B" strokeWidth="2.5" />
          <circle r="4" fill="#172D4B" />
        </g>

        {/* lever (decorative): drops when the machine is on */}
        <rect x="654" y="168" width="32" height="140" rx="16" fill="#F3F0E7" stroke="#172D4B" strokeWidth="3" />
        <g style={{ transform: `translateY(${on ? 92 : 0}px)`, transition: "transform 0.45s cubic-bezier(.3,1.4,.5,1)" }}>
          <circle cx="670" cy="192" r="18" fill="#EBC68B" stroke="#172D4B" strokeWidth="3" />
          <circle cx="670" cy="192" r="6" fill="#172D4B" opacity="0.8" />
        </g>

        {/* power button */}
        <g className="lab-power" transform="translate(112 314)">
          <circle r="42" fill="none" stroke="#EBC68B" strokeWidth="3" strokeDasharray="5 6" className="lab-power-ring" />
          <circle r="34" fill="#F3F0E7" stroke="#172D4B" strokeWidth="3" />
          <g style={{ transform: `translateY(${on ? 3 : 0}px)`, transition: "transform 0.15s" }}>
            <circle r="27" fill={on ? "#8FCBA5" : "#EBC68B"} stroke="#172D4B" strokeWidth="3" style={{ transition: "fill 0.3s" }} />
            <path d="M-9 -9 a13 13 0 1 0 18 0" fill="none" stroke="#172D4B" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M0 -16 v13" stroke="#172D4B" strokeWidth="3.2" strokeLinecap="round" />
          </g>
        </g>

        {/* output slot */}
        <rect x="270" y="350" width="220" height="16" rx="8" fill="#172D4B" />
        <rect x="278" y="354" width="204" height="4" rx="2" fill="#000" opacity="0.5" />

        {/* test tube base, glass, liquid, bubbles */}
        <rect x="556" y="124" width="88" height="14" rx="7" fill="#F3F0E7" stroke="#172D4B" strokeWidth="3" />
        <path d="M572 24 V 100 a28 28 0 0 0 56 0 V 24 Z" fill="#fff" fillOpacity="0.45" />
        <g clipPath="url(#lab-tube-clip)">
          <g className="lab-wave-wrap" style={{ transform: `translateY(${brewing ? 8 : 0}px)`, transition: "transform 0.8s" }}>
            <path className="lab-wave" d="M540 60 q10 -8 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 V 140 H 540 Z" fill="#8FCBA5" />
            <path className="lab-wave lab-wave-slow" d="M540 64 q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 V 140 H 540 Z" fill="#6FB48A" opacity="0.55" />
          </g>
          {[
            { x: 592, d: 2.6, delay: 0, r: 3.4 },
            { x: 606, d: 3.2, delay: 0.9, r: 2.6 },
            { x: 598, d: 2.9, delay: 1.7, r: 2 },
            { x: 612, d: 3.6, delay: 0.4, r: 3 },
            { x: 586, d: 3.1, delay: 2.1, r: 2.2 },
          ].map((b, i) => (
            <circle
              key={i}
              className="lab-bubble"
              cx={b.x}
              cy="118"
              r={b.r}
              fill="#fff"
              stroke="#172D4B"
              strokeWidth="1"
              style={{ ["--d" as string]: `${b.d}s`, ["--delay" as string]: `${b.delay}s` }}
            />
          ))}
        </g>
        <path d="M572 24 V 100 a28 28 0 0 0 56 0 V 24" fill="none" stroke="#172D4B" strokeWidth="3" strokeLinecap="round" filter="url(#pencil)" />
        <rect x="566" y="18" width="68" height="9" rx="4.5" fill="#F3F0E7" stroke="#172D4B" strokeWidth="3" />
        <path d="M580 40 V 84" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity="0.85" />
        <rect x="564" y="110" width="72" height="10" rx="5" fill="#EBC68B" stroke="#172D4B" strokeWidth="3" />

        {/* fumes */}
        {[
          { x: 592, d: 5.5, delay: 0, r: 11 },
          { x: 608, d: 6.5, delay: 1.8, r: 14 },
          { x: 598, d: 6, delay: 3.4, r: 10 },
        ].map((f, i) => (
          <circle
            key={i}
            className="lab-fume"
            cx={f.x}
            cy="8"
            r={f.r}
            fill="#fff"
            filter="url(#lab-soft)"
            style={{ ["--d" as string]: `${f.d}s`, ["--delay" as string]: `${f.delay}s` }}
          />
        ))}
      </svg>

      {/* Transparent, properly sized hit area on top of the drawn power button */}
      <button
        type="button"
        onClick={onPower}
        disabled={step !== 0 && step !== 4}
        aria-label={step === 4 ? "Run the machine again" : "Power on the machine"}
        className="lab-power-hit absolute -translate-x-1/2 -translate-y-1/2 rounded-full min-w-[48px] min-h-[48px] cursor-pointer disabled:cursor-default focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[#172D4B]"
        style={{ left: pctX(112), top: pctY(314), width: "12%", aspectRatio: "1" }}
      />

      {/* output slot: the experiment card slides out of here */}
      <div
        className="absolute overflow-hidden"
        style={{ WebkitMaskImage: "linear-gradient(#000 78%, transparent)", maskImage: "linear-gradient(#000 78%, transparent)", left: pctX(250), top: pctY(364), width: pctX(260), height: `${((500 - 364) / 550) * 100}%` }}
      >
        <button
          type="button"
          onClick={onOpenCard}
          tabIndex={cardOut ? 0 : -1}
          aria-hidden={!cardOut}
          className="lab-out-card absolute left-[6%] w-[88%] text-left rounded-[10px] border-2 border-[#172D4B] bg-[#F3F0E7] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#172D4B]"
          style={{
            top: "2%",
            padding: "3.4cqw 3.6cqw",
            transform: cardOut ? "translateY(0) rotate(-1.2deg)" : "translateY(-104%) rotate(0deg)",
            transition: "transform 0.7s cubic-bezier(.2,.85,.25,1)",
          }}
        >
          <span className="block font-mono uppercase" style={{ fontSize: "1.6cqw", letterSpacing: "0.12em", color: "#172D4B", opacity: 0.7 }}>
            Experiment {experiment.number}
          </span>
          <span className="block font-serif font-semibold leading-tight" style={{ fontSize: "2.5cqw", color: "#172D4B", marginTop: "0.5cqw" }}>
            {experiment.title}
          </span>
          <span className="block font-hand" style={{ fontSize: "2.6cqw", color: "#172D4B", marginTop: "0.6cqw" }}>
            “{experiment.headline}”
          </span>
        </button>
      </div>
    </div>
  );
};

export default LabMachine;
