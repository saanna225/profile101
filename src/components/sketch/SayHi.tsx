import { Reveal } from "./shared";

const links = [
  { label: "email", value: "sahanadiwakar12@gmail.com", href: "mailto:sahanadiwakar12@gmail.com" },
  { label: "linkedin", value: "in/sahana-diwakar", href: "https://www.linkedin.com/in/sahana-diwakar" },
  { label: "github", value: "saanna225", href: "https://github.com/saanna225" },
  { label: "medium", value: "@sahanadiwakar12", href: "https://medium.com/@sahanadiwakar12" },
];

const SayHi = () => (
  <section id="say-hi" className="py-24 md:py-32">
    <div className="max-w-3xl mx-auto px-5 md:px-8 text-center">
      <Reveal>
        <p className="font-hand text-2xl text-neutral-500">building something new?</p>
        <h2 className="font-hand text-6xl md:text-7xl font-bold text-neutral-900 leading-none mt-1">
          let's <span className="sketch-underline">grab a coffee</span>
        </h2>
        <p className="mt-6 text-lg text-neutral-700 leading-relaxed">
          Whether you need a community, an event, or someone to yap with about your new venture, my inbox is open.
        </p>
        <a
          href="mailto:sahanadiwakar12@gmail.com"
          className="inline-block mt-8 sketch-box px-7 py-3 text-lg font-medium bg-neutral-900 text-white hover:bg-[var(--strava)] hover:border-[var(--strava)] transition-colors"
        >
          say hi
        </a>
      </Reveal>

      <ul className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="group block border-t border-neutral-300 pt-3"
            >
              <span className="font-hand text-xl text-neutral-500">{l.label}</span>
              <span className="block text-sm text-neutral-900 group-hover:text-strava transition-colors break-all">
                {l.value} ↗
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
    <footer className="mt-20 text-center font-hand text-lg text-neutral-400">
      sketched with love (and a lot of coffee) in San Francisco
    </footer>
  </section>
);

export default SayHi;
