import * as React from "react";
import { cn } from "@/lib/utils";

function Textarea({
  className,
  ...props
}: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "min-h-24 w-full resize-y border-0 border-b border-[var(--ink)]/35 bg-transparent px-0 py-3 text-base text-[color:var(--ink)] outline-none transition-colors placeholder:text-[color:var(--ink)]/42 focus:border-[var(--ink)] focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
