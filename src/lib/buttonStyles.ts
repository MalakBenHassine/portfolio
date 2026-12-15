import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary";

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-accent text-white hover:bg-accent-dark",
  secondary: "border border-line-strong bg-card text-ink hover:border-accent hover:text-accent",
};

export function buttonClasses(variant: ButtonVariant = "primary", className?: string): string {
  return cn(
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium whitespace-nowrap transition-[color,background-color,border-color,transform] duration-200 hover:-translate-y-0.5",
    variantClasses[variant],
    className,
  );
}
