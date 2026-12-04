const links = [
  { href: "#lab", label: "lab" },
  { href: "#numbers", label: "numbers" },
  { href: "#events", label: "events" },
  { href: "#projects", label: "projects" },
  { href: "#say-hi", label: "say hi" },
];

const Nav = () => (
  <nav className="fixed top-0 inset-x-0 z-50 bg-[var(--paper)]/85 backdrop-blur-sm border-b border-neutral-200">
    <div className="max-w-6xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between">
      <a href="#top" className="font-hand text-3xl font-bold text-neutral-900">
        sahana<span className="text-strava">.</span>
      </a>
      <div className="flex items-center gap-4 md:gap-7 text-sm">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="hidden sm:inline text-neutral-600 hover:text-neutral-900 transition-colors"
          >
            {l.label}
          </a>
        ))}
        <a
          href="/Sahana-Diwakar-Resume.pdf"
          download="Sahana-Diwakar-Resume.pdf"
          className="sketch-box px-4 py-1.5 font-medium text-neutral-900 hover:bg-neutral-900 hover:text-white transition-colors"
        >
          resume
        </a>
      </div>
    </div>
  </nav>
);

export default Nav;
