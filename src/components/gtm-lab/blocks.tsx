import { useState } from "react";
import type { Block, MediaItem, Status } from "./types";
import ShapesDemo from "./ShapesDemo";
import DevSimulator from "./DevSimulator";
import WaitSimulator from "./WaitSimulator";

const STATUS_LABEL: Record<Status, string> = {
  observation: "Observed",
  proposed: "Proposed",
  validated: "Validated",
};

const Heading = ({ children }: { children: string }) => (
  <h3 className="font-serif text-2xl md:text-[28px] font-semibold leading-tight">{children}</h3>
);

const StatusChip = ({ status }: { status: Status }) => (
  <span
    className="inline-block rounded-full border-[1.5px] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em]"
    style={{
      borderColor: "var(--m-ink)",
      background: status === "validated" ? "var(--m-ink)" : "transparent",
      color: status === "validated" ? "var(--m-bg)" : "var(--m-ink)",
    }}
  >
    {STATUS_LABEL[status]}
  </span>
);

const Media = ({ item }: { item: MediaItem }) => (
  <figure>
    <div className="overflow-hidden rounded-xl border-[1.5px]" style={{ borderColor: "var(--m-ink)", aspectRatio: item.aspect ?? "16 / 10" }}>
      {item.src ? (
        item.type === "video" ? (
          <video src={item.src} poster={item.poster} preload="none" controls muted playsInline className="h-full w-full object-cover" />
        ) : (
          <img src={item.src} alt={item.alt} loading="lazy" className="h-full w-full object-cover" />
        )
      ) : (
        <div className="lab-placeholder grid h-full w-full place-items-center border-dashed px-5 text-center" role="img" aria-label={`Placeholder: ${item.alt}`}>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em]">{item.type} placeholder</p>
            <p className="mt-2 text-sm opacity-80">{item.placeholder}</p>
          </div>
        </div>
      )}
    </div>
    <figcaption className="mt-2 text-[13px] opacity-75">{item.caption}</figcaption>
  </figure>
);

const CodeBlock = ({ block }: { block: Extract<Block, { kind: "code" }> }) => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(block.code);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = block.code;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <div>
      <Heading>{block.title}</Heading>
      {block.caption && <p className="mt-1 text-sm opacity-75">{block.caption}</p>}
      <div className="mt-3 overflow-hidden rounded-xl bg-[#0E1D33] text-[#F3F0E7]">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] opacity-60">{block.language}</span>
          <button
            type="button"
            onClick={copy}
            className="rounded-full border border-white/25 px-3 py-1 font-mono text-[11px] uppercase tracking-wider hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EBC68B]"
          >
            <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
          </button>
        </div>
        <pre className="overflow-x-auto p-4 font-mono text-[12.5px] leading-relaxed" tabIndex={0}>
          {block.code.split("\n").map((line, i) => (
            <div key={i} className={line.trim().startsWith("//") ? "text-[#EBC68B]/80" : ""}>
              {line || " "}
            </div>
          ))}
        </pre>
      </div>
    </div>
  );
};

export const BlockView = ({ block }: { block: Block }) => {
  switch (block.kind) {
    case "text":
      return (
        <div>
          {block.heading && <Heading>{block.heading}</Heading>}
          <p className={`${block.heading ? "mt-2" : ""} max-w-2xl text-[17px] leading-relaxed`}>{block.body}</p>
        </div>
      );

    case "bullets":
      return (
        <div>
          <div className="flex flex-wrap items-center gap-3">
            {block.heading && <Heading>{block.heading}</Heading>}
            {block.status && <StatusChip status={block.status} />}
          </div>
          {block.items.length === 0 ? (
            <p className="mt-2 max-w-xl text-[15px] opacity-75">
              None yet. Nothing here is claimed as a result until it has been tested.
            </p>
          ) : (
            <ul className="mt-3 space-y-2.5">
              {block.items.map((it) => (
                <li key={it} className="flex gap-3 text-[16px] leading-snug">
                  <span aria-hidden="true" className="mt-[7px] h-2 w-2 shrink-0 rounded-full" style={{ background: "var(--m-ink)" }} />
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      );

    case "media":
      return (
        <div className={`grid gap-4 ${block.items.length > 1 ? "md:grid-cols-2" : ""}`}>
          {block.items.map((m) => (
            <Media key={m.caption} item={m} />
          ))}
        </div>
      );

    case "code":
      return <CodeBlock block={block} />;

    case "demo":
      if (block.demo === "shapes-contextual") return <ShapesDemo observedSrc={block.props?.observedSrc} />;
      if (block.demo === "wait-simulator") return <WaitSimulator />;
      return <DevSimulator />;

    case "loop":
      return (
        <div>
          {block.heading && <Heading>{block.heading}</Heading>}
          <ol className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-3">
            {block.steps.map((s, i) => (
              <li key={`${s}-${i}`} className="flex items-center gap-2">
                <span className="rounded-full border-[1.5px] px-3 py-1.5 text-[14px] font-medium" style={{ borderColor: "var(--m-ink)", background: "var(--m-soft)" }}>
                  {s}
                </span>
                {i < block.steps.length - 1 && (
                  <span aria-hidden="true" className="font-hand text-2xl leading-none">
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      );

    case "columns":
      return (
        <div>
          {block.heading && <Heading>{block.heading}</Heading>}
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {block.columns.map((c) => (
              <div key={c.title} className="rounded-xl border-[1.5px] p-4" style={{ borderColor: "var(--m-ink)", background: "var(--m-soft)" }}>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] opacity-70">{c.title}</p>
                <ul className="mt-2 space-y-1 text-[15px]">
                  {c.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      );

    case "callout":
      return (
        <div
          role="note"
          className="rounded-xl border-[1.5px] px-4 py-3 text-[15px] leading-snug"
          style={{ borderColor: "var(--m-ink)", background: block.tone === "warn" ? "var(--m-accent)" : "var(--m-soft)" }}
        >
          <span className="mr-2 font-mono text-[11px] uppercase tracking-[0.14em]">{block.tone === "warn" ? "Please note" : "Note"}</span>
          {block.text}
        </div>
      );

    case "sources":
      return (
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] opacity-70">Sources</p>
          <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
            {block.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 decoration-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                  {l.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      );
  }
};
