import { m } from "motion/react";
import logo from "@/assets/joyners-logistics-logo.png";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <m.a
      href="#top"
      className={cn("brand-lockup", className)}
      aria-label="Joyners Logistics LLC — back to top"
      whileHover={{ x: 2 }}
      transition={{ type: "spring", stiffness: 420, damping: 28 }}
    >
      <img
        className="brand-logo"
        src={logo}
        alt="Joyner’s Logistics — Freight Brokerage"
      />
    </m.a>
  );
}
