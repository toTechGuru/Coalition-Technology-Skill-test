import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
};

export function Card({ children, className }: CardProps) {
  return (
    <section
      className={cn(
        "rounded-2xl bg-[var(--card)] shadow-sm ring-1 ring-black/[0.04]",
        className,
      )}
    >
      {children}
    </section>
  );
}


