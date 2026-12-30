import type { FeaturedVideo as Video } from "./types";

/** Loaded only after the visitor selects a video-led experiment. */
const FeaturedVideo = ({ video }: { video: Video }) => (
  <figure className="overflow-hidden rounded-[26px] border-[1.5px] border-[#172D4B] bg-[#F3F0E7] text-[#172D4B]">
    <div className="aspect-video bg-[#172D4B]">
      <iframe
        src={video.embedUrl}
        title={video.title}
        loading="lazy"
        allow="fullscreen"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        className="block h-full w-full border-0"
      />
    </div>
    <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3 md:px-5">
      <span className="text-sm font-medium">{video.title} <span className="font-mono text-xs opacity-70">· {video.duration}</span></span>
      <a href={video.watchUrl} target="_blank" rel="noopener noreferrer" className="rounded font-mono text-[11px] uppercase tracking-wider underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
        Open original video ↗
      </a>
    </figcaption>
  </figure>
);

export default FeaturedVideo;
