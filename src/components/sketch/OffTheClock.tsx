import { Reveal, SectionTitle } from "./shared";

const stroke = {
  fill: "none",
  stroke: "#222",
  strokeWidth: 2.2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  filter: "url(#pencil)",
};

const Coffee = () => (
  <svg viewBox="0 0 120 120" className="w-24 h-24" aria-hidden="true">
    <g {...stroke}>
      <path d="M45 18 c-6 8 6 12 0 20" className="animate-pulse" />
      <path d="M60 14 c-6 8 6 12 0 20" className="animate-pulse" />
      <path d="M75 18 c-6 8 6 12 0 20" className="animate-pulse" />
      <path d="M28 48 L 34 98 Q 36 106 46 106 L 74 106 Q 84 106 86 98 L 92 48 Z" />
      <path d="M90 58 c 16 -2 18 22 -2 24" />
      <ellipse cx="60" cy="48" rx="32" ry="6" />
      <path d="M50 70 c 6 -6 14 -6 20 0 c -6 6 -14 6 -20 0" />
    </g>
  </svg>
);

const Shoe = () => (
  <svg viewBox="0 0 120 120" className="w-24 h-24" aria-hidden="true">
    <g {...stroke}>
      <path d="M14 82 L 16 56 Q 18 46 28 48 L 44 52 Q 52 54 58 62 L 70 70 Q 96 72 104 80 Q 108 88 100 90 L 20 92 Q 13 92 14 82 Z" />
      <path d="M16 84 L 104 84" />
      <path d="M40 54 l 6 10 M48 58 l 6 9 M56 63 l 5 8" />
      <path d="M2 64 h 8 M0 74 h 9 M4 54 h 7" stroke="#fc4c02" />
    </g>
  </svg>
);

const Shuttle = () => (
  <svg viewBox="0 0 120 120" className="w-24 h-24" aria-hidden="true">
    <g {...stroke}>
      <ellipse cx="38" cy="82" rx="10" ry="10" />
      <path d="M30 76 L 14 30 M38 72 L 34 24 M46 76 L 56 30" />
      <path d="M14 30 Q 34 18 56 30" />
      <path d="M22 54 Q 36 48 50 54" />
      <ellipse cx="88" cy="40" rx="16" ry="22" transform="rotate(30 88 40)" />
      <path d="M80 60 L 64 104" />
      <path d="M78 26 l 20 28 M84 22 l 16 22 M74 34 l 18 26 M76 44 l 24 -10 M74 52 l 26 -12" strokeWidth="1" />
    </g>
  </svg>
);

const Yap = () => (
  <svg viewBox="0 0 120 120" className="w-24 h-24" aria-hidden="true">
    <g {...stroke}>
      <path d="M12 22 h 58 q 8 0 8 8 v 22 q 0 8 -8 8 h -34 l -14 12 v -12 h -10 q -8 0 -8 -8 v -22 q 0 -8 8 -8 z" />
      <path d="M50 64 h 50 q 8 0 8 8 v 18 q 0 8 -8 8 h -6 v 12 l -14 -12 h -30 q -8 0 -8 -8 v -18 q 0 -8 8 -8 z" />
      <path d="M24 38 h 40 M24 46 h 26" strokeWidth="1.6" />
      <path d="M64 80 h 32" strokeWidth="1.6" />
    </g>
    <text x="76" y="96" fontFamily="Caveat" fontSize="13" fill="#fc4c02">!!</text>
  </svg>
);

const items = [
  { Doodle: Coffee, title: "coffee", note: "Always up for trying a new cafe. Tell me your favorite one." },
  { Doodle: Shoe, title: "running", note: "I love a good run. It's also why my numbers below look like a Strava map." },
  { Doodle: Shuttle, title: "badminton", note: "Love the game, and I have a medal or two from tournaments." },
  { Doodle: Yap, title: "yapping", note: "Building something new? Tell me all about it. I love hearing these stories." },
];

const OffTheClock = () => (
  <section className="pt-10 pb-20 md:pt-14 md:pb-28">
    <div className="max-w-6xl mx-auto px-5 md:px-8">
      <SectionTitle kicker="when I'm not working" title="off the clock" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
        {items.map(({ Doodle, title, note }, i) => (
          <Reveal key={title} delay={i * 120} className="flex flex-col items-start">
            <Doodle />
            <h3 className="font-hand text-3xl font-bold mt-2">{title}</h3>
            <p className="text-neutral-600 text-sm leading-relaxed mt-1 max-w-[16rem]">{note}</p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default OffTheClock;
