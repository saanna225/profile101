import { useRef, useState } from "react";

/**
 * The GTM Lab gramophone with a packet of discs.
 * One disc per experiment. Hover, focus or tap the packet to fan the discs out.
 * Choose a disc and it moves onto the platter and keeps spinning.
 * The scene is 480 by 400 units. Everything is positioned in percentages so it scales.
 */
export interface Disc {
  id: string;
  /** Short label printed on the disc, for example "001". */
  label: string;
  title: string;
  /** Vinyl label color. */
  color: string;
  /** A disc with no experiment yet. It cannot be played. */
  empty?: boolean;
}

interface Props {
  discs: Disc[];
  playingId: string | null;
  reduced: boolean;
  onPlay: (id: string) => void;
  onStop: () => void;
}

const W = 480;
const H = 400;
const D = 190; // disc size in scene units
const PLATTER = { x: 160, y: 244 };
const PACKET_X = 396;
const pct = (v: number, of: number) => `${(v / of) * 100}%`;

const NAVY = "#172D4B";
const CREAM = "#F3F0E7";
const AMBER = "#EBC68B";
const SKY = "#C5D9F5";

const DiscFace = ({ label, color, empty }: Pick<Disc, "label" | "color" | "empty">) => (
  <svg viewBox="0 0 200 200" className="block h-full w-full" aria-hidden="true">
    <circle cx="100" cy="100" r="98" fill={NAVY} stroke="#0B1829" strokeWidth="3" />
    {[88, 80, 72, 64, 56, 48].map((r) => (
      <circle key={r} cx="100" cy="100" r={r} fill="none" stroke="#2C4A72" strokeWidth="1.4" />
    ))}
    <path d="M100 100 L100 6 A94 94 0 0 1 176 46 Z" fill="#fff" opacity="0.07" />
    <path d="M100 100 L100 194 A94 94 0 0 1 24 154 Z" fill="#fff" opacity="0.07" />
    <circle cx="100" cy="100" r="40" fill={empty ? CREAM : color} stroke="#0B1829" strokeWidth="2.5" />
    <text x="100" y="109" textAnchor="middle" fontSize="26" fontWeight="700" fill={NAVY} fontFamily="'IBM Plex Mono', ui-monospace, monospace">
      {label}
    </text>
    <circle cx="100" cy="100" r="3.5" fill={NAVY} />
  </svg>
);

const Turntable = ({ discs, playingId, reduced, onPlay, onStop }: Props) => {
  const [hover, setHover] = useState(false);
  const [focusIn, setFocusIn] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [caption, setCaption] = useState<string | null>(null);
  const leave = useRef<number>();

  const enter = () => {
    window.clearTimeout(leave.current);
    setHover(true);
  };
  const out = () => {
    window.clearTimeout(leave.current);
    leave.current = window.setTimeout(() => setHover(false), 140);
  };

  const fanned = hover || focusIn || pinned;
  const playing = playingId !== null;
  const inPacket = discs.filter((d) => d.id !== playingId);
  // Two real discs need enough space for both centres to be tappable on small screens.
  const gap = inPacket.length === 2 ? 84 : inPacket.length > 2 ? Math.min(50, 90 / (inPacket.length - 1)) : 0;
  const fanCenter = inPacket.length === 2 ? PACKET_X - 16 : PACKET_X;

  const place = (d: Disc) => {
    if (d.id === playingId) {
      return { x: PLATTER.x, y: PLATTER.y, rx: 64, rz: 0, s: 0.8, z: 2 };
    }
    const i = inPacket.findIndex((p) => p.id === d.id);
    const off = (i - (inPacket.length - 1) / 2) * gap;
    return fanned
      ? { x: fanCenter + off, y: 286, rx: 0, rz: off * 0.18, s: 0.56, z: Math.max(0, 2 - i) }
      : { x: PACKET_X + off * 0.4, y: 350, rx: 0, rz: 0, s: 0.56, z: Math.max(0, 2 - i) };
  };

  const arm = playing ? 0 : 32;
  const labelFor = (d: Disc) => (d.empty ? `${d.title}. Coming soon.` : `Experiment ${d.label}, ${d.title}`);

  return (
    <div
      className="relative mx-auto w-full max-w-[460px] select-none"
      style={{ aspectRatio: `${W} / ${H}` }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setPinned(false);
      }}
    >
      {/* Back layer: horn, gramophone box, packet back */}
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="160" cy="394" rx="150" ry="7" fill={NAVY} opacity="0.08" />
        {/* horn */}
        <g stroke={NAVY} strokeWidth="3.5" filter="url(#pencil)">
          <path d="M250 276 Q262 204 293 162 L367 58 Q330 190 278 276 Z" fill={AMBER} />
          <ellipse cx="330" cy="110" rx="22" ry="64" transform="rotate(35 330 110)" fill="#E2B36A" />
          <ellipse cx="330" cy="110" rx="12" ry="46" transform="rotate(35 330 110)" fill={NAVY} opacity="0.35" stroke="none" />
          <rect x="248" y="262" width="32" height="16" rx="4" fill={CREAM} />
        </g>
        {/* box */}
        <g stroke={NAVY} strokeWidth="3.5" filter="url(#pencil)">
          <rect x="62" y="384" width="26" height="12" rx="4" fill={NAVY} />
          <rect x="232" y="384" width="26" height="12" rx="4" fill={NAVY} />
          <rect x="22" y="276" width="276" height="112" rx="16" fill={SKY} />
          <rect x="22" y="276" width="276" height="16" rx="8" fill={NAVY} />
        </g>
        <g stroke={NAVY} strokeWidth="2.5" opacity="0.7">
          <path d="M50 322 H130 M50 336 H130 M50 350 H130" />
        </g>
        <rect x="186" y="318" width="86" height="40" rx="8" fill={CREAM} stroke={NAVY} strokeWidth="2.5" />
        <text x="229" y="343" textAnchor="middle" fontSize="16" fontWeight="700" fill={NAVY} fontFamily="'IBM Plex Mono', ui-monospace, monospace" letterSpacing="2">
          GTM
        </text>
        {/* platter */}
        <ellipse cx={PLATTER.x} cy={PLATTER.y + 24} rx="92" ry="17" fill={NAVY} />
        <ellipse cx={PLATTER.x} cy={PLATTER.y + 20} rx="92" ry="17" fill="#2C4A72" />
        {/* packet back */}
        <rect x="316" y="268" width="160" height="126" rx="8" fill={CREAM} stroke={NAVY} strokeWidth="3.5" filter="url(#pencil)" />
      </svg>

      {/* Packet toggle: for touch and keyboard. Hover works too. */}
      <button
        type="button"
        aria-expanded={fanned}
        aria-label={fanned ? "Close the packet of experiments" : "Open the packet of experiments"}
        onClick={() => setPinned((v) => !v)}
        onMouseEnter={enter}
        onMouseLeave={out}
        onFocus={() => setFocusIn(true)}
        onBlur={() => setFocusIn(false)}
        className="absolute z-[4] rounded-lg focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#172D4B]"
        style={{ left: pct(316, W), top: pct(320, H), width: pct(160, W), height: pct(74, H) }}
      />
      {/* Discs */}
      <div className="pointer-events-none absolute inset-0" style={{ containerType: "inline-size" }}>
        {discs.map((d) => {
          const p = place(d);
          const isPlaying = d.id === playingId;
          const clickable = isPlaying || fanned;
          return (
            <button
              key={d.id}
              type="button"
              aria-label={isPlaying ? `Now playing: ${labelFor(d)}. Press to put it back.` : labelFor(d)}
              aria-disabled={d.empty || undefined}
              tabIndex={clickable ? 0 : -1}
              onClick={() => {
                if (d.empty) return;
                if (isPlaying) onStop();
                else {
                  onPlay(d.id);
                  setPinned(false);
                }
              }}
              onMouseEnter={() => {
                if (!isPlaying) enter();
                setCaption(labelFor(d));
              }}
              onMouseLeave={() => {
                if (!isPlaying) out();
                setCaption(null);
              }}
              onFocus={() => {
                setFocusIn(true);
                setCaption(labelFor(d));
              }}
              onBlur={() => {
                setFocusIn(false);
                setCaption(null);
              }}
              className={`lab-disc absolute rounded-full focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#172D4B] ${d.empty ? "cursor-not-allowed" : "cursor-pointer"}`}
              style={{
                left: pct(p.x, W),
                top: pct(p.y, H),
                width: pct(D, W),
                aspectRatio: "1",
                zIndex: p.z,
                pointerEvents: clickable ? "auto" : "none",
                transform: `translate(-50%, -50%) perspective(900px) rotateX(${p.rx}deg) rotateZ(${p.rz}deg) scale(${p.s})`,
                transition: reduced ? "none" : undefined,
              }}
            >
              <span className={`block h-full w-full ${isPlaying && !reduced ? "lab-disc-spin" : ""}`}>
                <DiscFace label={d.label} color={d.color} empty={d.empty} />
              </span>
            </button>
          );
        })}
      </div>

      {/* Front layer: sleeve front, tonearm, notes */}
      <svg viewBox={`0 0 ${W} ${H}`} className="pointer-events-none absolute inset-0 z-[3] h-full w-full" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <rect x="316" y="320" width="160" height="74" rx="8" fill={AMBER} stroke={NAVY} strokeWidth="3.5" filter="url(#pencil)" />
        <text x="396" y="350" textAnchor="middle" fontSize="12" fontWeight="500" fill={NAVY} fontFamily="'IBM Plex Mono', ui-monospace, monospace" letterSpacing="2">
          EXPERIMENTS
        </text>
        <text x="396" y="374" textAnchor="middle" fontSize="22" fill={NAVY} fontFamily="Caveat, cursive">
          pick a disc
        </text>
        <g style={{ transformOrigin: "268px 244px", transform: `rotate(${arm}deg)`, transition: reduced ? "none" : "transform 0.7s ease" }}>
          <path d="M268 244 L212 232" stroke={NAVY} strokeWidth="4" />
          <rect x="198" y="226" width="18" height="11" rx="3" fill={CREAM} stroke={NAVY} strokeWidth="3" transform="rotate(14 207 231)" />
          <circle cx="268" cy="244" r="9" fill={CREAM} stroke={NAVY} strokeWidth="3.5" />
        </g>
        {playing && !reduced &&
          [
            [352, 52, "0s"],
            [376, 74, "1s"],
            [338, 30, "2s"],
          ].map(([x, y, delay]) => (
            <g key={String(x)} className="lab-note" style={{ animationDelay: String(delay) }}>
              <circle cx={x as number} cy={y as number} r="5" fill={NAVY} />
              <path d={`M${(x as number) + 5} ${y} V${(y as number) - 20} q9 3 9 12`} stroke={NAVY} strokeWidth="2.5" />
            </g>
          ))}
      </svg>

      <p className="sr-only" role="status" aria-live="polite">
        {caption ?? ""}
      </p>
      <span className="pointer-events-none absolute left-0 right-0 -bottom-7 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-[#172D4B]/70">
        {caption ?? (playing ? "Now playing. Tap the disc to put it back." : "Hover the packet and pick a disc")}
      </span>
    </div>
  );
};

export default Turntable;
