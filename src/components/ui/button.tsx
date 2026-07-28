import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-none text-sm font-semibold uppercase tracking-[0.12em] transition-[background-color,color,transform,border-color] outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ink)] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "btn-default border border-[var(--orange)] bg-[var(--orange)] hover:bg-[var(--cream)] hover:border-[var(--cream)] focus-visible:ring-[var(--orange)]",
        outline:
          "btn-outline border border-white/35 bg-transparent hover:border-white hover:bg-white focus-visible:ring-white",
        ink:
          "btn-ink border border-[var(--ink)] bg-[var(--ink)] hover:bg-transparent focus-visible:ring-[var(--ink)]",
        cream:
          "btn-cream border border-[var(--cream)] bg-[var(--cream)] hover:bg-[var(--lime)] hover:border-[var(--lime)] focus-visible:ring-[var(--cream)]",
      },
      size: {
        default: "h-12 px-5",
        lg: "h-14 px-6 text-[0.75rem]",
        icon: "size-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
