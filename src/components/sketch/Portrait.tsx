import { useEffect, useState } from "react";

/**
 * Starts as a pencil sketch. A pencil then scribbles back and forth in rows,
 * and the color shows up only where it has scribbled (about 5s).
 * The pencil and the color mask follow the same path with SMIL timing, so they stay in sync.
 */

const W = 640;
const H = 800;
const START = "0.8s";
const DUR = "5s";

// Horizontal scratchy passes, top to bottom, with a little wobble so it feels hand made.
const scribble = (() => {
  let seed = 7;
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  const rows = 30;
  const step = (H + 60) / rows;
  let d = `M -40 ${-10}`;
  for (let i = 0; i < rows; i++) {
    const y = -10 + i * step;
    const goingRight = i % 2 === 0;
    const x1 = goingRight ? W + 40 : -40;
    const midX = W / 2 + (rand() - 0.5) * 120;
    const midY = y + step * 0.5 + (rand() - 0.5) * 22;
    d += ` Q ${midX.toFixed(0)} ${midY.toFixed(0)} ${x1} ${(y + step).toFixed(0)}`;
  }
  return d;
})();

const Portrait = () => {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    setReduce(!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <div className="relative w-[210px] sm:w-[250px] md:w-[300px] shrink-0">
      <div className="relative w-full aspect-[4/5] rotate-[2deg]">
        <div
          className="absolute inset-0 overflow-hidden bg-white border-[2px] border-neutral-900 shadow-[6px_8px_0_rgba(0,0,0,0.08)]"
          style={{ borderRadius: "28px 6px 32px 8px / 8px 30px 6px 26px" }}
        >
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="absolute inset-0 w-full h-full"
            role="img"
            aria-label="Sahana Diwakar"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              {/* rough, scratchy edges on the pencil strokes */}
              <filter id="scratch" x="-10%" y="-10%" width="120%" height="120%">
                <feTurbulence type="fractalNoise" baseFrequency="0.09 0.6" numOctaves="2" seed="4" />
                <feDisplacementMap in="SourceGraphic" scale="34" xChannelSelector="R" yChannelSelector="G" />
              </filter>
              <mask id="scribble-mask" maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
                <rect width={W} height={H} fill="black" />
                <path
                  d={scribble}
                  fill="none"
                  stroke="white"
                  strokeWidth="60"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength={1}
                  strokeDasharray="1"
                  strokeDashoffset={reduce ? 0 : 1}
                  filter="url(#scratch)"
                >
                  {!reduce && (
                    <animate attributeName="stroke-dashoffset" from="1" to="0" begin={START} dur={DUR} fill="freeze" />
                  )}
                </path>
                {/* make sure the very end is fully colored once the scribbling is done */}
                <rect width={W} height={H} fill="white" opacity={reduce ? 1 : 0}>
                  {!reduce && <set attributeName="opacity" to="1" begin={`${0.8 + 5}s`} />}
                </rect>
              </mask>
            </defs>

            <image href="/images/sketch/me-sketch.jpg" width={W} height={H} preserveAspectRatio="xMidYMid slice" />
            <image
              href="/images/sketch/me-color.jpg"
              width={W}
              height={H}
              preserveAspectRatio="xMidYMid slice"
              mask="url(#scribble-mask)"
            />

            {/* the pencil, tip at the origin, rides the same path */}
            {!reduce && (
              <g opacity="0">
                <set attributeName="opacity" to="1" begin={START} />
                <set attributeName="opacity" to="0" begin={`${0.8 + 5}s`} />
                <animateMotion path={scribble} begin={START} dur={DUR} fill="freeze" calcMode="paced" />
                <g transform="rotate(-40) scale(1.6)">
                  <g stroke="#222" strokeWidth="2" strokeLinejoin="round">
                    <path d="M0 0 L 22 -9 L 22 9 Z" fill="#f1dcc0" />
                    <path d="M0 0 L 7 -3 L 7 3 Z" fill="#333" />
                    <path d="M22 -9 H 130 V 9 H 22 Z" fill="#f2c94c" />
                    <path d="M22 -3 H 130 M22 3 H 130" strokeWidth="1" strokeOpacity="0.4" />
                    <path d="M130 -9 H 142 V 9 H 130 Z" fill="#c9ccd1" />
                    <path d="M142 -9 H 158 Q 164 0 158 9 H 142 Z" fill="#e8a0a0" />
                  </g>
                </g>
              </g>
            )}
          </svg>
        </div>
      </div>
    </div>
  );
};

export default Portrait;
