import { useEffect, useRef, useState } from "react";

/**
 * "Press play to hear me say hi" bubble that sits by the bagel mic.
 * Drop the recording at public/audio/hello.m4a. Until that file exists, nothing shows.
 */
const SRC = "/audio/hello.m4a";

const VoiceHello = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [available, setAvailable] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    // Hosts often answer a missing file with index.html, so check that it really is audio.
    fetch(SRC, { method: "HEAD" })
      .then((r) => setAvailable(r.ok && (r.headers.get("content-type") || "").startsWith("audio")))
      .catch(() => setAvailable(false));
  }, []);

  if (!available) return null;

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (playing) {
      a.pause();
      a.currentTime = 0;
      setPlaying(false);
    } else {
      a.currentTime = 0;
      a.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  };

  return (
    <div className="absolute -right-4 md:-right-28 -top-6 md:top-2">
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Stop Sahana's voice note" : "Play Sahana's voice note"}
        className="relative sketch-box bg-white px-4 py-2 font-hand text-xl text-neutral-900 hover:bg-neutral-900 hover:text-white transition-colors flex items-center gap-2 rotate-[3deg]"
      >
        <span
          className={`inline-grid place-items-center w-6 h-6 rounded-full text-xs ${
            playing ? "bg-[var(--strava)] text-white animate-pulse" : "bg-neutral-900 text-white"
          }`}
        >
          {playing ? "■" : "▶"}
        </span>
        {playing ? "that's me!" : "hear me say hi"}
      </button>
      <audio ref={audioRef} src={SRC} preload="none" onEnded={() => setPlaying(false)} />
    </div>
  );
};

export default VoiceHello;
