/**
 * Starts as a pencil sketch, then a paintbrush sweeps across and paints the color in (about 5s).
 */
const Portrait = () => (
  <div className="relative w-[210px] sm:w-[250px] md:w-[300px] shrink-0">
    <div className="relative w-full aspect-[4/5] rotate-[2deg]">
      {/* paper backing + wobbly frame */}
      <div
        className="absolute inset-0 overflow-hidden bg-white border-[2px] border-neutral-900 shadow-[6px_8px_0_rgba(0,0,0,0.08)]"
        style={{ borderRadius: "28px 6px 32px 8px / 8px 30px 6px 26px" }}
      >
        <img
          src="/images/sketch/me-sketch.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <img
          src="/images/sketch/me-color.jpg"
          alt="Sahana Diwakar"
          className="absolute inset-0 w-full h-full object-cover paint-in"
        />
      </div>

      {/* the brush doing the painting */}
      <svg viewBox="0 0 130 30" className="absolute w-28 h-7 pointer-events-none brush-sweep" aria-hidden="true">
        <g stroke="#222" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
          <path d="M4 13 H 70 Q 74 15 70 17 H 4 Q 1 15 4 13 Z" fill="#b5835a" />
          <path d="M70 11 H 86 V 19 H 70 Z" fill="#c9ccd1" />
          <path d="M86 11 Q 110 8 124 15 Q 110 22 86 19 Z" fill="var(--strava)" />
          <path d="M92 13 Q 108 13 118 15 M92 17 Q 108 17 118 15" strokeWidth="0.7" strokeOpacity="0.5" />
        </g>
      </svg>
    </div>
  </div>
);

export default Portrait;
