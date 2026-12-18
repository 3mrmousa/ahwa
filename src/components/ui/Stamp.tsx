import { cn } from "@/lib/cn";

/** The round brass stamp that sits over photos. */
export function Stamp({
  top,
  mid,
  bottom,
  className,
}: {
  top: string;
  mid: string;
  bottom: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex size-28 flex-col items-center justify-center rounded-full border border-brass/60 bg-ink/85 text-center backdrop-blur-sm",
        className,
      )}
    >
      <span className="text-[0.55rem] uppercase tracking-[0.22em] text-sand-dim">{top}</span>
      <span className="font-display text-2xl leading-tight text-brass">{mid}</span>
      <span className="text-[0.55rem] uppercase tracking-[0.22em] text-sand-dim">{bottom}</span>
    </div>
  );
}
