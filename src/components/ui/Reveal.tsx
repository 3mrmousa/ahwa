import { cn } from "@/lib/cn";

type Kind = "up" | "mask" | "scale" | "fade";

/** Marks a block for the scroll animation in MotionProvider. */
export function Reveal({
  children,
  kind = "up",
  delay = 0,
  className,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  kind?: Kind;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article" | "span" | "p";
}) {
  return (
    <Tag data-reveal={kind} data-delay={delay} className={cn(className)}>
      {children}
    </Tag>
  );
}
