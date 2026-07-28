import * as React from "react";
import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-12 w-full border-0 border-b border-[var(--ink)]/35 bg-transparent px-0 text-base text-[color:var(--ink)] outline-none transition-colors placeholder:text-[color:var(--ink)]/42 focus:border-[var(--ink)] focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
