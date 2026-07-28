import { m } from "motion/react";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  inverted?: boolean;
  compact?: boolean;
};

export function Logo({
  className,
  inverted = false,
  compact = false,
}: LogoProps) {
  return (
    <m.a
      href="#top"
      className={cn("brand-lockup", className)}
      aria-label="Footprints Brokerage LLC — back to top"
      whileHover={{ x: 2 }}
      transition={{ type: "spring", stiffness: 420, damping: 28 }}
    >
      <svg
        className="brand-mark"
        viewBox="0 0 58 58"
        role="img"
        aria-label="Footprints routeprint mark"
      >
        <path
          d="M5 5h48v38L38 53H5V5Z"
          fill={inverted ? "var(--cream)" : "var(--orange)"}
        />
        <path
          d="M38 53V38h15"
          fill="none"
          stroke={inverted ? "var(--orange)" : "var(--ink)"}
          strokeWidth="2"
        />
        <path
          d="M14 42c0-8.9 7.8-10.1 7.8-18.2 0-6.6 5-10.6 13.1-10.6H45"
          fill="none"
          stroke="var(--ink)"
          strokeLinecap="square"
          strokeWidth="4"
        />
        <rect x="10.5" y="37.5" width="8" height="8" fill="var(--ink)" />
        <rect x="18" y="23" width="8" height="8" fill="var(--ink)" />
        <rect x="31" y="9" width="8" height="8" fill="var(--ink)" />
        <circle cx="45" cy="13" r="4" fill="var(--lime)" />
      </svg>

      {!compact && (
        <span className="brand-type" aria-hidden="true">
          <span
            className="brand-name"
            style={{ color: inverted ? "var(--cream)" : undefined }}
          >
            FOOTPRINTS
          </span>
          <span
            className="brand-sub"
            style={{ color: inverted ? "var(--cream)" : undefined }}
          >
            BROKERAGE LLC
          </span>
        </span>
      )}
    </m.a>
  );
}
