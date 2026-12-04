import type { IllustrationKey, ModulePalette } from "./types";

interface IlloProps {
  p: ModulePalette;
  /** false when the visitor prefers reduced motion */
  animate: boolean;
}

const sw = { strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

/** Two mini chats: an unrelated ad on the left, a well placed one on the right. */
const ChatCompare = ({ p }: IlloProps) => {
  const panel = (x: number, good: boolean) => (
    <g transform={`translate(${x} 0)`}>
      <rect x="0" y="16" width="170" height="188" rx="16" fill={p.soft} stroke={p.ink} {...sw} />
      <rect x="86" y="32" width="70" height="16" rx="8" fill={p.accent} stroke={p.ink} {...sw} />
      <rect x="14" y="58" width="104" height="14" rx="7" fill="#fff" stroke={p.ink} {...sw} />
      <rect x="14" y="78" width="72" height="14" rx="7" fill="#fff" stroke={p.ink} {...sw} />
      {good && <rect x="70" y="98" width="86" height="14" rx="7" fill={p.accent} stroke={p.ink} {...sw} />}
      <g className="lab-ad" transform={`translate(0 ${good ? 22 : 0})`}>
        <rect
          x="14"
          y="106"
          width="142"
          height="66"
          rx="10"
          fill="#fff"
          stroke={p.ink}
          strokeWidth="2"
          strokeDasharray={good ? undefined : "5 4"}
        />
        <rect x="22" y="114" width="36" height="36" rx="7" fill={p.accent} stroke={p.ink} {...sw} />
        {good ? (
          <g stroke={p.ink} {...sw} fill="none">
            <rect x="26" y="125" width="28" height="14" rx="7" />
            <path d="M33 129 v6 M30 132 h6" />
            <circle cx="46" cy="130" r="1.2" fill={p.ink} />
            <circle cx="49" cy="134" r="1.2" fill={p.ink} />
          </g>
        ) : (
          <text x="40" y="140" textAnchor="middle" fontSize="22" fontWeight="700" fill={p.ink} fontFamily="Fraunces, serif">
            ?
          </text>
        )}
        <rect x="66" y="118" width="60" height="7" rx="3.5" fill={p.ink} opacity="0.75" />
        <rect x="66" y="131" width="76" height="6" rx="3" fill={p.ink} opacity="0.25" />
        <rect x="102" y="150" width="46" height="14" rx="7" fill={p.ink} />
        <rect x="128" y="108" width="24" height="9" rx="4.5" fill="none" stroke={p.ink} strokeWidth="1.5" />
      </g>
      {good ? (
        <g className="lab-check" transform="translate(150 18)">
          <circle r="11" fill={p.accent} stroke={p.ink} {...sw} />
          <path d="M-5 0 l3.5 4 l7 -8" fill="none" stroke={p.ink} {...sw} />
        </g>
      ) : (
        <g transform="translate(150 18)">
          <circle r="11" fill="#fff" stroke={p.ink} {...sw} />
          <path d="M-4 -4 l8 8 M4 -4 l-8 8" fill="none" stroke={p.ink} {...sw} />
        </g>
      )}
    </g>
  );
  return (
    <svg viewBox="0 0 400 220" className="lab-illo w-full h-auto" aria-hidden="true">
      {panel(14, false)}
      {panel(216, true)}
      <text x="200" y="116" textAnchor="middle" fontSize="15" fill={p.ink} fontFamily="Caveat, cursive" fontWeight="700">
        vs
      </text>
    </svg>
  );
};

/** A tiny code editor wired to a rendered sponsored card. */
const CodeCard = ({ p }: IlloProps) => (
  <svg viewBox="0 0 400 220" className="lab-illo w-full h-auto" aria-hidden="true">
    <rect x="12" y="22" width="206" height="176" rx="14" fill="#0E1D33" stroke={p.ink} {...sw} />
    <path d="M12 52 H218" stroke={p.ink} {...sw} opacity="0.5" />
    {[0, 1, 2].map((i) => (
      <circle key={i} cx={30 + i * 15} cy="37" r="4" fill={[p.accent, "#9ED0B0", "#C5D9F5"][i]} />
    ))}
    {[
      [28, 70, 70, "#EBC68B"],
      [44, 88, 110, "#C5D9F5"],
      [44, 106, 84, "#E4DCEE"],
      [28, 124, 52, "#EBC68B"],
      [44, 142, 120, "#C5D9F5"],
      [44, 160, 64, "#9ED0B0"],
    ].map(([x, y, w, c], i) => (
      <rect key={i} x={x as number} y={y as number} width={w as number} height="8" rx="4" fill={c as string} opacity="0.9" />
    ))}
    <rect className="lab-cursor" x="112" y="160" width="6" height="12" fill="#F3F0E7" />
    <path
      className="lab-flow"
      d="M218 110 C 236 110, 232 110, 252 110"
      fill="none"
      stroke={p.accent}
      strokeWidth="3"
      strokeDasharray="4 5"
      strokeLinecap="round"
    />
    <circle cx="252" cy="110" r="4" fill={p.accent} />
    <g className="lab-ad">
      <rect x="258" y="52" width="130" height="116" rx="14" fill="#fff" stroke={p.ink} {...sw} />
      <rect x="270" y="64" width="106" height="48" rx="9" fill={p.accent} stroke={p.ink} {...sw} />
      <circle cx="323" cy="88" r="12" fill="#fff" stroke={p.ink} {...sw} />
      <rect x="270" y="122" width="74" height="8" rx="4" fill={p.ink} opacity="0.8" />
      <rect x="270" y="136" width="96" height="6" rx="3" fill={p.ink} opacity="0.25" />
      <rect x="318" y="148" width="58" height="14" rx="7" fill={p.ink} />
      <rect x="342" y="46" width="42" height="12" rx="6" fill={p.ink} />
      <text x="363" y="55.5" textAnchor="middle" fontSize="7" fill="#F3F0E7" fontFamily="IBM Plex Mono, monospace" fontWeight="500">
        AD
      </text>
    </g>
  </svg>
);

/** A small network of developers, users and feedback nodes. */
const Network = ({ p }: IlloProps) => {
  const nodes: [number, number, number, string][] = [
    [200, 110, 20, p.accent],
    [90, 60, 13, "#fff"],
    [320, 56, 13, "#fff"],
    [70, 156, 12, p.soft],
    [330, 162, 13, p.soft],
    [150, 188, 10, "#fff"],
    [262, 184, 10, "#fff"],
    [200, 36, 10, p.soft],
    [28, 104, 9, p.accent],
    [378, 108, 9, p.accent],
  ];
  const edges: [number, number][] = [
    [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [0, 7], [1, 8], [2, 9], [1, 7], [3, 5], [4, 6], [2, 7],
  ];
  return (
    <svg viewBox="0 0 400 220" className="lab-illo w-full h-auto" aria-hidden="true">
      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a][0]}
          y1={nodes[a][1]}
          x2={nodes[b][0]}
          y2={nodes[b][1]}
          stroke={p.ink}
          strokeWidth="1.8"
          strokeDasharray="3 5"
          className="lab-flow"
          style={{ animationDelay: `${i * -0.3}s` }}
        />
      ))}
      {nodes.map(([x, y, r, fill], i) => (
        <g key={i}>
          {i === 0 && (
            <circle cx={x} cy={y} r={r + 8} fill="none" stroke={p.ink} strokeWidth="1.5" className="lab-ring" />
          )}
          <circle cx={x} cy={y} r={r} fill={fill} stroke={p.ink} {...sw} />
          {i === 0 && <path d="M192 110 h16 M200 102 v16" stroke={p.ink} {...sw} />}
        </g>
      ))}
      {/* feedback speech bubbles */}
      <g transform="translate(248 62)" stroke={p.ink} {...sw} fill={p.accent}>
        <path d="M0 0 h34 a6 6 0 0 1 6 6 v14 a6 6 0 0 1 -6 6 h-18 l-8 8 v-8 h-8 a6 6 0 0 1 -6 -6 v-14 a6 6 0 0 1 6 -6 z" />
      </g>
    </svg>
  );
};

/** Two brand-style cards joined by a contextual signal. */
const BrandSignal = ({ p, animate }: IlloProps) => (
  <svg viewBox="0 0 400 220" className="lab-illo w-full h-auto" aria-hidden="true">
    <g>
      <rect x="14" y="40" width="112" height="140" rx="16" fill="#172D4B" stroke={p.ink} {...sw} />
      <circle cx="70" cy="86" r="22" fill="none" stroke="#EBC68B" strokeWidth="4" />
      <path d="M58 86 h24 M70 74 v24" stroke="#EBC68B" strokeWidth="4" strokeLinecap="round" />
      <rect x="32" y="126" width="76" height="8" rx="4" fill="#C5D9F5" />
      <rect x="32" y="142" width="54" height="6" rx="3" fill="#C5D9F5" opacity="0.5" />
    </g>
    <g>
      <rect x="274" y="40" width="112" height="140" rx="16" fill="#fff" stroke={p.ink} {...sw} />
      <circle cx="312" cy="82" r="14" fill={p.accent} stroke={p.ink} {...sw} />
      <circle cx="346" cy="92" r="10" fill="#C5D9F5" stroke={p.ink} {...sw} />
      <circle cx="328" cy="110" r="8" fill="#DCE7D5" stroke={p.ink} {...sw} />
      <rect x="292" y="130" width="76" height="8" rx="4" fill={p.ink} opacity="0.8" />
      <rect x="292" y="146" width="54" height="6" rx="3" fill={p.ink} opacity="0.25" />
    </g>
    <path
      id="lab-signal-path"
      d="M126 110 C 170 50, 230 170, 274 110"
      fill="none"
      stroke={p.ink}
      strokeWidth="2"
      strokeDasharray="4 5"
      strokeLinecap="round"
    />
    <g>
      <circle r="7" fill={p.accent} stroke={p.ink} {...sw}>
        {animate && (
          <animateMotion dur="3.2s" repeatCount="indefinite" path="M126 110 C 170 50, 230 170, 274 110" />
        )}
      </circle>
      {!animate && <circle cx="200" cy="110" r="7" fill={p.accent} stroke={p.ink} {...sw} />}
    </g>
  </svg>
);

/** A four stage funnel with dots dropping through it. */
const Funnel = ({ p }: IlloProps) => {
  const stages = [
    { w: 340, y: 24, fill: p.soft },
    { w: 262, y: 64, fill: "#fff" },
    { w: 184, y: 104, fill: p.soft },
    { w: 110, y: 144, fill: p.accent },
  ];
  return (
    <svg viewBox="0 0 400 220" className="lab-illo w-full h-auto" aria-hidden="true">
      {stages.map((s, i) => (
        <rect key={i} x={200 - s.w / 2} y={s.y} width={s.w} height="32" rx="16" fill={s.fill} stroke={p.ink} {...sw} />
      ))}
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          cx={170 + i * 30}
          cy="36"
          r="5"
          fill={p.ink}
          className="lab-drop"
          style={{ animationDelay: `${i * 0.5}s` }}
        />
      ))}
      <path d="M200 176 v22 M190 190 l10 10 l10 -10" fill="none" stroke={p.ink} {...sw} />
    </svg>
  );
};

/** A chat where the agent is still working, with a small sponsored card waiting beside it. */
const WaitSlot = ({ p }: IlloProps) => (
  <svg viewBox="0 0 400 220" className="lab-illo w-full h-auto" aria-hidden="true">
    <rect x="16" y="16" width="230" height="188" rx="16" fill={p.soft} stroke={p.ink} {...sw} />
    <rect x="110" y="32" width="120" height="16" rx="8" fill={p.accent} stroke={p.ink} {...sw} />
    <rect x="30" y="60" width="150" height="14" rx="7" fill="#fff" stroke={p.ink} {...sw} />
    <rect x="30" y="102" width="132" height="30" rx="15" fill="#fff" stroke={p.ink} {...sw} />
    {[0, 1, 2].map((i) => (
      <circle key={i} cx={52 + i * 22} cy="117" r="5" fill={p.ink} className="lab-cursor" style={{ animationDelay: `${i * 0.25}s` }} />
    ))}
    <rect x="30" y="150" width="200" height="12" rx="6" fill="#fff" stroke={p.ink} {...sw} />
    <rect x="30" y="150" width="104" height="12" rx="6" fill={p.accent} stroke={p.ink} {...sw} />
    <text x="30" y="188" fontSize="13" fill={p.ink} fontFamily="'IBM Plex Mono', monospace">
      working 0:42
    </text>
    <g className="lab-ad">
      <rect x="268" y="84" width="118" height="84" rx="12" fill="#fff" stroke={p.ink} strokeWidth="2" strokeDasharray="5 4" />
      <rect x="278" y="94" width="42" height="14" rx="7" fill={p.ink} />
      <rect x="278" y="118" width="98" height="10" rx="5" fill={p.soft} stroke={p.ink} strokeWidth="1.6" />
      <rect x="278" y="136" width="64" height="10" rx="5" fill={p.soft} stroke={p.ink} strokeWidth="1.6" />
    </g>
    <path d="M250 126 H262 m-6 -6 l6 6 l-6 6" fill="none" stroke={p.ink} {...sw} />
  </svg>
);

const map: Record<IllustrationKey, (props: IlloProps) => JSX.Element> = {
  "chat-compare": ChatCompare,
  "code-card": CodeCard,
  network: Network,
  "brand-signal": BrandSignal,
  funnel: Funnel,
  "wait-slot": WaitSlot,
};

export const Illustration = ({ name, ...rest }: IlloProps & { name: IllustrationKey }) => {
  const C = map[name];
  return <C {...rest} />;
};
