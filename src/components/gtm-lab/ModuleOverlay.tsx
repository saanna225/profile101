import { useEffect, useLayoutEffect, useRef, type CSSProperties } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import type { LabModule } from "./types";
import { BlockView } from "./blocks";

interface Props {
  modules: LabModule[];
  index: number | null;
  origin: DOMRect | null;
  reduced: boolean;
  onIndex: (i: number) => void;
  onClose: () => void;
}

/**
 * Large editorial view for one module, in its own palette.
 * Radix Dialog handles the focus trap, Escape, aria roles and returning focus.
 * The card to overlay effect is a clip-path animation that starts at the clicked card.
 */
const ModuleOverlay = ({ modules, index, origin, reduced, onIndex, onClose }: Props) => {
  const open = index !== null;
  const ref = useRef<HTMLDivElement>(null);
  const scrollY = useRef(0);
  const m = index !== null ? modules[index] : null;

  // Remember the page scroll so closing puts the visitor back exactly where they were.
  useEffect(() => {
    if (open) scrollY.current = window.scrollY;
    else if (scrollY.current) window.scrollTo(0, scrollY.current);
  }, [open]);

  // Grow from the card's rectangle to full screen.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!open || !el || !origin || reduced || !el.animate) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const from = `inset(${origin.top}px ${w - origin.right}px ${h - origin.bottom}px ${origin.left}px round 26px)`;
    el.animate([{ clipPath: from }, { clipPath: "inset(0px 0px 0px 0px round 0px)" }], {
      duration: 420,
      easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
    });
    // Only on first open, not when moving between modules.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Arrow keys move between modules.
  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" && index < modules.length - 1) onIndex(index + 1);
      if (e.key === "ArrowLeft" && index > 0) onIndex(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, modules.length, onIndex]);

  const prev = index !== null && index > 0 ? modules[index - 1] : null;
  const next = index !== null && index < modules.length - 1 ? modules[index + 1] : null;

  return (
    <Dialog.Root open={open} onOpenChange={(o) => !o && onClose()}>
      <Dialog.Portal>
        {m && (
          <Dialog.Content
            ref={ref}
            aria-describedby={undefined}
            className="gtm-lab fixed inset-0 z-[100] overflow-y-auto outline-none"
            style={
              {
                background: m.palette.bg,
                color: m.palette.ink,
                ["--m-bg" as string]: m.palette.bg,
                ["--m-ink" as string]: m.palette.ink,
                ["--m-accent" as string]: m.palette.accent,
                ["--m-soft" as string]: m.palette.soft,
              } as CSSProperties
            }
          >
            <header
              className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b-[1.5px] px-4 py-3 md:px-8"
              style={{ background: m.palette.bg, borderColor: m.palette.ink }}
            >
              <ol className="flex items-center gap-1.5" aria-label="Modules">
                {modules.map((mod, i) => (
                  <li key={mod.id}>
                    <button
                      type="button"
                      onClick={() => onIndex(i)}
                      aria-label={`${i + 1}. ${mod.label}`}
                      aria-current={i === index ? "step" : undefined}
                      className="grid h-9 min-w-9 place-items-center rounded-full border-[1.5px] px-2 font-mono text-[11px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                      style={{
                        borderColor: m.palette.ink,
                        background: i === index ? m.palette.ink : "transparent",
                        color: i === index ? m.palette.bg : m.palette.ink,
                        outlineColor: m.palette.ink,
                      }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </button>
                  </li>
                ))}
              </ol>
              <Dialog.Close
                className="rounded-full border-[1.5px] px-4 py-2 font-mono text-[12px] uppercase tracking-wider focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{ borderColor: m.palette.ink, outlineColor: m.palette.ink }}
              >
                Close ✕
              </Dialog.Close>
            </header>

            <div key={m.id} className={`${reduced ? "" : "lab-rise"} mx-auto max-w-4xl px-5 pb-24 pt-10 md:px-8 md:pt-16`}>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] opacity-70">
                {String((index ?? 0) + 1).padStart(2, "0")} · {m.label}
              </p>
              <Dialog.Title className="mt-3 font-serif text-5xl font-semibold leading-[1.02] md:text-7xl">{m.headline}</Dialog.Title>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed opacity-85">{m.summary}</p>

              <div className="mt-12 space-y-12">
                {m.blocks.map((b, i) => (
                  <BlockView key={i} block={b} />
                ))}
              </div>

              <nav className="mt-20 flex items-stretch justify-between gap-3 border-t-[1.5px] pt-6" style={{ borderColor: m.palette.ink }} aria-label="Move between modules">
                {prev ? (
                  <button type="button" onClick={() => onIndex((index ?? 1) - 1)} className="text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] opacity-70">← Previous</span>
                    <span className="mt-1 block font-serif text-xl font-semibold">{prev.headline}</span>
                  </button>
                ) : (
                  <span />
                )}
                {next && (
                  <button type="button" onClick={() => onIndex((index ?? 0) + 1)} className="text-right focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] opacity-70">Next →</span>
                    <span className="mt-1 block font-serif text-xl font-semibold">{next.headline}</span>
                  </button>
                )}
              </nav>
            </div>
          </Dialog.Content>
        )}
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default ModuleOverlay;
