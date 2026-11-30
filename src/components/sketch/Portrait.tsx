import { useState } from "react";
import { ScribbleArrow } from "./shared";

/**
 * Starts as a pencil sketch, then a pencil sweeps across and colors it in.
 * Hover (or tap on phones) turns it back into a sketch.
 */
const Portrait = () => {
  const [sketchy, setSketchy] = useState(false);

  return (
    <div className="relative w-[210px] sm:w-[250px] md:w-[300px] shrink-0">
      <button
        type="button"
        onClick={() => setSketchy((s) => !s)}
        onMouseEnter={() => setSketchy(true)}
        onMouseLeave={() => setSketchy(false)}
        aria-label="Photo of Sahana. Hover or tap to see the pencil sketch."
        className="group relative block w-full aspect-[4/5] rotate-[2deg] transition-transform duration-300 hover:rotate-0"
      >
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
            className={`absolute inset-0 w-full h-full object-cover color-in transition-opacity duration-500 ${
              sketchy ? "opacity-0" : "opacity-100"
            }`}
          />
        </div>

        {/* the pencil that does the coloring */}
        <svg
          viewBox="0 0 120 30"
          className="absolute w-24 h-6 pointer-events-none pencil-sweep"
          aria-hidden="true"
        >
          <g stroke="#222" strokeWidth="1.5" strokeLinejoin="round">
            <path d="M10 6 H 92 V 24 H 10 Z" fill="#f2c94c" />
            <path d="M2 6 H 10 V 24 H 2 Z" fill="#e8a0a0" />
            <path d="M92 6 L 114 15 L 92 24 Z" fill="#f1dcc0" />
            <path d="M107 12 L 114 15 L 107 18 Z" fill="#222" />
            <path d="M10 12 H 92 M10 18 H 92" strokeWidth="0.8" strokeOpacity="0.4" />
          </g>
        </svg>
      </button>

      <div className="mt-4 flex items-center gap-1 justify-end pr-2 text-neutral-500">
        <ScribbleArrow className="w-10 h-5 -scale-y-100 rotate-[200deg]" />
        <span className="font-hand text-xl whitespace-nowrap">
          <span className="hidden md:inline">hover</span>
          <span className="md:hidden">tap</span> to sketch me again
        </span>
      </div>
    </div>
  );
};

export default Portrait;
