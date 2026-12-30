/** Data model for The GTM Lab. To add a new experiment, create a file in ./experiments and register it in GtmLab.tsx. */

export type Status = "observation" | "proposed" | "validated";

export type IllustrationKey = "chat-compare" | "code-card" | "network" | "brand-signal" | "funnel" | "wait-slot";

export interface LabPalette {
  navy: string;
  sky: string;
  cream: string;
  sage: string;
  amber: string;
  lavender: string;
}

/** Colors used by one module card and its expanded overlay. */
export interface ModulePalette {
  bg: string;
  ink: string;
  accent: string;
  soft: string;
}

export interface MediaItem {
  type: "screenshot" | "gif" | "video";
  /** Leave empty to show a labelled placeholder. Files go in /public/lab/... */
  src?: string;
  poster?: string;
  alt: string;
  caption: string;
  /** What should replace the placeholder. */
  placeholder: string;
  /** CSS aspect ratio, for example "16 / 10". */
  aspect?: string;
}

export interface SourceLink {
  label: string;
  href: string;
}

/** Optional video shown above the module grid. */
export interface FeaturedVideo {
  title: string;
  embedUrl: string;
  watchUrl: string;
  duration: string;
}

export type DemoKey = "shapes-contextual" | "dev-simulator" | "wait-simulator";

export type Block =
  | { kind: "text"; heading?: string; body: string }
  | { kind: "bullets"; heading?: string; status?: Status; items: string[] }
  | { kind: "media"; items: MediaItem[] }
  | { kind: "code"; title: string; language: string; caption?: string; code: string }
  | { kind: "demo"; demo: DemoKey; props?: Record<string, string> }
  | { kind: "loop"; heading?: string; steps: string[] }
  | { kind: "columns"; heading?: string; columns: { title: string; items: string[] }[] }
  | { kind: "callout"; tone: "info" | "warn"; text: string }
  | { kind: "sources"; links: SourceLink[] };

export interface LabModule {
  id: string;
  /** Short name for the mono label, for example "Product Intelligence". */
  label: string;
  headline: string;
  summary: string;
  illustration: IllustrationKey;
  /** Desktop column span out of 12. */
  span: 12 | 7 | 5;
  palette: ModulePalette;
  blocks: Block[];
}

export interface Experiment {
  id: string;
  number: string;
  companies: string[];
  title: string;
  headline: string;
  support: string;
  date: string;
  status: string;
  tags: string[];
  disclaimer: string;
  palette: LabPalette;
  featuredVideo?: FeaturedVideo;
  modules: LabModule[];
}
