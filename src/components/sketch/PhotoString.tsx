type Photo = { src: string; caption: string; alt: string };

const photos: Photo[] = [
  { src: "/images/sketch/coffee.jpg", caption: "coffee first, always", alt: "Sahana holding a big latte at a sidewalk cafe" },
  { src: "/images/sketch/badminton.jpg", caption: "badminton medals!", alt: "Sahana with friends after a badminton tournament, wearing medals" },
  { src: "/images/sketch/geese.jpg", caption: "geese gang @ GutGutGoose", alt: "Event guests holding goose plushies and goose posters" },
  { src: "/images/sketch/chutney.jpg", caption: "this chutney is cursed", alt: "A plate printed with 'This chutney is cursed!'" },
  { src: "/images/sketch/first-mic.jpg", caption: "my first mic, back in college", alt: "Sahana speaking at a podium in college" },
];

// String sags like a quadratic curve. SVG is 70px tall; y(t) = 8 + 120·t(1−t).
const sagY = (t: number) => 8 + 120 * t * (1 - t);
const positions = [0.1, 0.3, 0.5, 0.7, 0.9];
const tilts = [3, -2.5, 2, -3, 2.5];

const PhotoString = () => (
  <div className="relative w-full overflow-x-auto scrollbar-hide pb-6">
    <div className="relative min-w-[960px] h-[350px]">
      {/* the thread */}
      <svg
        className="absolute inset-x-0 top-0 w-full h-[70px]"
        viewBox="0 0 1000 70"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,8 Q500,128 1000,8"
          fill="none"
          stroke="#3a3a3a"
          strokeWidth="1.4"
          vectorEffect="non-scaling-stroke"
          filter="url(#pencil)"
        />
      </svg>

      {photos.map((p, i) => {
        const t = positions[i];
        return (
          <figure
            key={p.src}
            className="absolute -translate-x-1/2"
            style={{ left: `${t * 100}%`, top: `${sagY(t) - 6}px` }}
          >
            <div
              className="swing relative"
              style={
                {
                  "--tilt": `${tilts[i]}deg`,
                  "--dur": `${4.5 + i * 0.6}s`,
                  "--delay": `${-i * 0.9}s`,
                } as React.CSSProperties
              }
            >
              {/* clothespin */}
              <div className="mx-auto w-3 h-6 bg-[#d8c4a0] border border-[#9c8762] rounded-sm relative z-10" />
              <div className="-mt-2 bg-white p-2.5 pb-3 shadow-[0_6px_16px_rgba(0,0,0,0.12)] border border-neutral-200 w-[170px]">
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  className="w-full h-[190px] object-cover grayscale-[15%]"
                />
                <figcaption className="font-hand text-xl text-neutral-800 text-center mt-2 leading-tight">
                  {p.caption}
                </figcaption>
              </div>
            </div>
          </figure>
        );
      })}
    </div>
    <p className="sm:hidden font-hand text-lg text-neutral-500 text-center -mt-2">swipe for more →</p>
  </div>
);

export default PhotoString;
