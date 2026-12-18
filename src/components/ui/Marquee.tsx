import { cn } from "@/lib/cn";

/** A brass ribbon of words that runs forever. Pure CSS, no JS. */
export function Marquee({ items, className, reverse = false }: { items: string[]; className?: string; reverse?: boolean }) {
  const track = [...items, ...items];

  return (
    <div className={cn("overflow-hidden border-y border-sand/12 bg-coal py-3", className)}>
      <div
        className="flex w-max animate-marquee gap-10 whitespace-nowrap will-change-transform"
        style={reverse ? { animationDirection: "reverse" } : undefined}
      >
        {track.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-10 text-sm tracking-[0.18em] text-sand/70">
            {item}
            <span aria-hidden className="text-brass">
              ◆
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
