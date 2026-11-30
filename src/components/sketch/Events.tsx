import { Reveal, SectionTitle } from "./shared";
import VoiceHello from "./VoiceHello";

const Bagel = () => (
  <svg viewBox="0 0 200 200" className="w-full h-full bagel-spin" aria-hidden="true">
    <g filter="url(#pencil)" strokeLinecap="round">
      <circle cx="100" cy="100" r="72" fill="#f3e3c3" stroke="#222" strokeWidth="2.4" />
      {/* crust shading */}
      <path d="M44 66 A 70 70 0 0 1 120 30" fill="none" stroke="#c9a467" strokeWidth="6" strokeOpacity="0.5" />
      <path d="M160 130 A 70 70 0 0 1 90 171" fill="none" stroke="#c9a467" strokeWidth="6" strokeOpacity="0.5" />
      <circle cx="100" cy="100" r="22" fill="var(--paper)" stroke="#222" strokeWidth="2.2" />
      {/* sesame seeds */}
      {Array.from({ length: 22 }).map((_, i) => {
        const a = (i / 22) * Math.PI * 2 + (i % 2) * 0.15;
        const r = 40 + (i % 3) * 10;
        const x = 100 + Math.cos(a) * r;
        const y = 100 + Math.sin(a) * r;
        return (
          <ellipse
            key={i}
            cx={x}
            cy={y}
            rx="3.2"
            ry="1.6"
            transform={`rotate(${(a * 180) / Math.PI + 40} ${x} ${y})`}
            fill="#fff"
            stroke="#222"
            strokeWidth="1"
          />
        );
      })}
    </g>
  </svg>
);

const Mic = () => (
  <svg viewBox="0 0 40 70" className="w-12 h-20" aria-hidden="true">
    <g filter="url(#pencil)" stroke="#222" strokeWidth="2" strokeLinecap="round">
      <rect x="10" y="2" width="20" height="30" rx="10" fill="#fff" />
      <path d="M12 12 h16 M12 18 h16 M12 24 h16" strokeWidth="1" />
      <path d="M5 24 a 15 15 0 0 0 30 0" fill="none" />
      <path d="M20 40 V 60 M10 62 h20" />
    </g>
  </svg>
);

const photos = [
  { src: "/images/sketch/workshop.jpg", caption: "community workshop", alt: "A speaker presenting to a packed room in a brick loft", rot: "-rotate-2" },
  { src: "/images/sketch/meet-fo.jpg", caption: "Wajo meetup with Fo", alt: "A Wajo AI event with a 'Meet Fo' slide on screen", rot: "rotate-1" },
  { src: "/images/sketch/fireside.jpg", caption: "a full house", alt: "A fireside chat with a large audience on couches", rot: "-rotate-1" },
];

const kinds = ["hackathon", "private dinners", "community workshops"];

const Events = () => (
  <section id="events" className="py-20 md:py-28">
    <div className="max-w-6xl mx-auto px-5 md:px-8">
      <SectionTitle kicker="I like a room full of people" title="events I hosted" />

      <div className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 items-center">
        {/* spinning bagel with orbiting mic */}
        <Reveal className="relative mx-auto w-[260px] h-[260px] md:w-[320px] md:h-[320px]">
          <div className="absolute inset-[12%]">
            <Bagel />
          </div>
          <div className="absolute inset-0 orbit">
            {/* translate on the wrapper, counter-spin on the inner div, so the mic stays upright */}
            <div className="absolute left-1/2 -top-4 -translate-x-1/2">
              <div className="orbit-upright">
                <Mic />
              </div>
            </div>
          </div>
          <VoiceHello />
          <p className="absolute -bottom-6 inset-x-0 text-center font-hand text-2xl text-neutral-700">
            6 events in 3 weeks
          </p>
        </Reveal>

        <div>
          <Reveal>
            <p className="text-lg text-neutral-700 leading-relaxed max-w-xl">
              From a hackathon to small private dinners, I plan the whole thing: the idea, the guest list, the partners,
              the outreach and the follow up. Then I track what came out of it.
            </p>
            <div className="flex flex-wrap gap-2 mt-5">
              {kinds.map((k) => (
                <span key={k} className="sketch-box px-3 py-1 font-hand text-xl text-neutral-800">
                  {k}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      {/* taped photos */}
      <div className="mt-20 grid sm:grid-cols-3 gap-8 md:gap-10">
        {photos.map((p, i) => (
          <Reveal key={p.src} delay={i * 150}>
            <figure className={`relative bg-white p-3 pb-4 border border-neutral-200 shadow-[0_6px_18px_rgba(0,0,0,0.08)] ${p.rot} hover:rotate-0 transition-transform`}>
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-[#efe6c8]/80 border border-[#d9cfae] rotate-[-3deg]" />
              <img src={p.src} alt={p.alt} loading="lazy" className="w-full aspect-[4/3] object-cover" />
              <figcaption className="font-hand text-2xl text-center mt-2 text-neutral-800">{p.caption}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Events;
