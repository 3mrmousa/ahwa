import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "solid" | "outline";

const variants: Record<Variant, string> = {
  solid: "bg-brass text-ink hover:bg-sand",
  outline: "border border-sand/25 text-sand hover:border-brass hover:text-brass",
};

export function Button({
  href,
  children,
  variant = "solid",
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-300",
        variants[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}
