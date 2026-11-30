import PhotoString from "./PhotoString";
import Portrait from "./Portrait";
import { ScribbleArrow } from "./shared";

const Hero = () => (
  <header id="top" className="pt-28 md:pt-36">
    <div className="max-w-6xl mx-auto px-5 md:px-8 flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-10 md:gap-12">
      <div className="min-w-0">
        <p className="font-hand text-3xl text-neutral-500 pop-in">hi, I'm</p>
        <h1
          className="font-hand text-7xl md:text-8xl font-bold leading-[0.9] text-neutral-900 pop-in"
          style={{ animationDelay: "80ms" }}
        >
          Sahana Diwakar
        </h1>
        <p
          className="mt-6 max-w-2xl text-xl md:text-2xl leading-snug text-neutral-800 pop-in"
          style={{ animationDelay: "160ms" }}
        >
          I grow AI products by{" "}
          <span className="sketch-underline">building the communities</span>{" "}
          around them.
        </p>
        <p
          className="mt-4 max-w-2xl text-neutral-600 leading-relaxed pop-in"
          style={{ animationDelay: "240ms" }}
        >
          Growth and community at{" "}
          <strong className="text-neutral-900 font-medium">Wajo AI</strong>.
          Before that, first intern at{" "}
          <strong className="text-neutral-900 font-medium">GutGutGoose</strong>{" "}
          (YC), running partnerships and events. Electrical engineer by
          training, so I still build the tools I use. Based in San Francisco.
        </p>
        <p
          className="mt-3 max-w-2xl text-neutral-600 leading-relaxed pop-in"
          style={{ animationDelay: "300ms" }}
        >
          I also love writing, and solving customer needs through dev marketing.{" "}
          <a
            href="https://medium.com/@sahanadiwakar12"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-neutral-900 underline decoration-[var(--strava)] decoration-2 underline-offset-4 hover:text-strava transition-colors"
          >
            Read my posts on Medium ↗
          </a>
        </p>
      </div>
      <div
        className="self-center md:self-auto pop-in"
        style={{ animationDelay: "200ms" }}
      >
        <Portrait />
      </div>
    </div>

    <div className="max-w-6xl mx-auto px-5 md:px-8">
      <div className="relative mt-10 hidden md:block">
        <span className="absolute right-6 -top-2 font-hand text-xl text-neutral-500 rotate-[-4deg]">
          a few of my favorite frames
        </span>
        <ScribbleArrow className="absolute right-0 top-4 w-14 h-8 text-neutral-400 rotate-[60deg]" />
      </div>
    </div>

    <div className="mt-10 md:mt-12 max-w-7xl mx-auto px-2 md:px-6">
      <PhotoString />
    </div>
  </header>
);

export default Hero;
