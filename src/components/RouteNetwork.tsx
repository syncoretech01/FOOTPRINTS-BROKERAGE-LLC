import { useEffect, useRef } from "react";

export function RouteNetwork() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    let revertScope: (() => void) | undefined;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    void import("animejs").then(({ animate, createScope, stagger, svg }) => {
      if (!active || !root.current) return;

      const scope = createScope({ root: root.current }).add(() => {
        animate(svg.createDrawable(".network-route"), {
          draw: ["0 0", "0 1"],
          duration: 1900,
          delay: stagger(170),
          ease: "inOutCubic",
        });

        animate(".network-dot", {
          scale: [0.82, 1.28, 0.82],
          opacity: [0.5, 1, 0.5],
          duration: 1800,
          delay: stagger(260),
          ease: "inOutSine",
          loop: true,
        });
      });

      revertScope = () => scope.revert();
    });

    return () => {
      active = false;
      revertScope?.();
    };
  }, []);

  return (
    <div ref={root} className="route-network" aria-hidden="true">
      <div className="map-index">48–STATE ROUTING / GENERAL FREIGHT</div>

      <svg viewBox="0 0 700 560" className="route-map">
        <g className="map-grid" opacity="0.23">
          {Array.from({ length: 12 }).map((_, index) => (
            <line
              key={`v-${index}`}
              x1={30 + index * 58}
              x2={30 + index * 58}
              y1="20"
              y2="540"
            />
          ))}
          {Array.from({ length: 10 }).map((_, index) => (
            <line
              key={`h-${index}`}
              x1="20"
              x2="680"
              y1={28 + index * 56}
              y2={28 + index * 56}
            />
          ))}
        </g>

        <path
          className="network-route route-shadow"
          d="M63 421 C128 420 122 317 196 314 S286 357 327 292 S393 166 468 199 S552 267 635 114"
        />
        <path
          className="network-route route-main"
          d="M63 421 C128 420 122 317 196 314 S286 357 327 292 S393 166 468 199 S552 267 635 114"
        />
        <path
          className="network-route route-secondary"
          d="M196 314 C217 245 174 198 232 145 S343 101 387 130"
        />
        <path
          className="network-route route-secondary"
          d="M327 292 C388 325 439 363 527 335 S604 291 665 313"
        />

        <g className="network-dot">
          <circle cx="63" cy="421" r="13" className="dot-ring" />
          <circle cx="63" cy="421" r="5" className="dot-core" />
        </g>
        <g className="network-dot">
          <circle cx="327" cy="292" r="13" className="dot-ring" />
          <circle cx="327" cy="292" r="5" className="dot-core lime" />
        </g>
        <g className="network-dot">
          <circle cx="635" cy="114" r="13" className="dot-ring" />
          <circle cx="635" cy="114" r="5" className="dot-core" />
        </g>

        <g className="map-label" transform="translate(38 447)">
          <rect width="112" height="31" />
          <text x="12" y="20">PICKUP / 00</text>
        </g>
        <g className="map-label" transform="translate(536 72)">
          <rect width="120" height="31" />
          <text x="12" y="20">DELIVERY / 01</text>
        </g>
      </svg>

      <div className="dispatch-card dispatch-card--top">
        <span className="dispatch-kicker">COORDINATION</span>
        <strong>LOAD IN MOTION</strong>
        <span className="status-line">
          <i /> Route active
        </span>
      </div>

      <div className="dispatch-card dispatch-card--bottom">
        <span>ORIGIN</span>
        <strong>DOCK A</strong>
        <span className="route-arrow">→</span>
        <span>DESTINATION</span>
        <strong>DOCK B</strong>
      </div>
    </div>
  );
}
