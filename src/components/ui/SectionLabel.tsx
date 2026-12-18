import { cn } from "@/lib/cn";

/** Small brass label that opens a section. */
export function SectionLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("eyebrow flex items-center gap-3 text-brass", className)}>
      <span aria-hidden className="h-px w-7 bg-brass/60" />
      {children}
    </p>
  );
}
