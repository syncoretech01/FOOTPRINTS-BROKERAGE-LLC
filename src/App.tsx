import { useRef, useState, type FormEvent } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AnimatePresence,
  m,
  useMotionValue,
  useSpring,
} from "motion/react";
import {
  ArrowDownRight,
  ArrowRight,
  Check,
  Menu,
  MoveRight,
  PackageCheck,
  Route,
  ShieldCheck,
  X,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { RouteNetwork } from "@/components/RouteNetwork";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const services = [
  {
    number: "01",
    title: "Full Truckload",
    short: "FTL",
    copy: "Direct carrier capacity for freight that needs the trailer, the timeline, and a clear point of contact.",
    tag: "Dedicated capacity",
  },
  {
    number: "02",
    title: "Partial & LTL",
    short: "LTL",
    copy: "Practical routing for freight that does not need the whole truck—planned around timing, handling, and fit.",
    tag: "Right-sized routing",
  },
  {
    number: "03",
    title: "Specialized Coordination",
    short: "SPC",
    copy: "Thoughtful load planning for shipments with specific equipment, handling, or appointment requirements.",
    tag: "Detail-led planning",
  },
  {
    number: "04",
    title: "Time-Critical Freight",
    short: "EXP",
    copy: "Responsive coordination when the pickup window is tight and the delivery schedule cannot move.",
    tag: "Schedule focused",
  },
];

const steps = [
  {
    number: "01",
    title: "Share the load",
    copy: "Send the lane, freight details, timing, and any special requirements.",
  },
  {
    number: "02",
    title: "We match + manage",
    copy: "We coordinate carrier fit, confirm expectations, and stay close to the shipment.",
  },
  {
    number: "03",
    title: "Delivery confirmed",
    copy: "You get clear closure at destination, including proof of delivery.",
  },
];

function MagneticButton({
  href,
  children,
  variant = "default",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "default" | "outline" | "ink" | "cream";
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 240, damping: 18 });
  const springY = useSpring(y, { stiffness: 240, damping: 18 });

  return (
    <m.div
      className="button-motion-wrap"
      style={{ x: springX, y: springY }}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        const box = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - box.left - box.width / 2) * 0.12);
        y.set((event.clientY - box.top - box.height / 2) * 0.12);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      whileTap={{ scale: 0.97 }}
    >
      <Button asChild size="lg" variant={variant}>
        <a href={href}>
          {children}
          <ArrowDownRight aria-hidden="true" size={17} strokeWidth={1.7} />
        </a>
      </Button>
    </m.div>
  );
}

function App() {
  const app = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const intro = gsap.timeline({ defaults: { ease: "power4.out" } });

        intro
          .from("[data-hero-eyebrow]", {
            y: 18,
            opacity: 0,
            duration: 0.65,
          })
          .from(
            "[data-hero-line]",
            {
              yPercent: 112,
              rotate: 2,
              duration: 1.05,
              stagger: 0.1,
            },
            "-=0.35",
          )
          .from(
            "[data-hero-support]",
            {
              y: 24,
              opacity: 0,
              duration: 0.75,
              stagger: 0.08,
            },
            "-=0.62",
          )
          .from(
            ".hero-map-shell",
            {
              clipPath: "inset(0 0 100% 0)",
              duration: 1.15,
            },
            "-=1.05",
          );

        gsap.to(".hero-word--outline", {
          xPercent: 4,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });

        gsap.to(".capability-track", {
          xPercent: -18,
          ease: "none",
          scrollTrigger: {
            trigger: ".capability-band",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
          },
        });

        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
          gsap.from(element, {
            y: 56,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 86%",
              once: true,
            },
          });
        });

        gsap.from(".service-row", {
          xPercent: (index) => (index % 2 === 0 ? -4 : 4),
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".services-list",
            start: "top 78%",
            once: true,
          },
        });

        gsap.fromTo(
          ".process-progress",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".process-steps",
              start: "top 70%",
              end: "bottom 65%",
              scrub: 0.5,
            },
          },
        );

        gsap.from(".process-step", {
          opacity: 0.28,
          y: 30,
          stagger: 0.16,
          scrollTrigger: {
            trigger: ".process-steps",
            start: "top 74%",
            end: "bottom 70%",
            scrub: 0.6,
          },
        });

        document.fonts.ready.then(() => ScrollTrigger.refresh());
      });

      return () => media.revert();
    },
    { scope: app },
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div ref={app} className="site-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <Logo />

        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#services">Services</a>
          <a href="#why">Why Footprints</a>
          <a href="#process">How it works</a>
          <a href="#carriers">Carriers</a>
        </nav>

        <Button asChild className="header-cta">
          <a href="#quote">
            Move a load
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </Button>

        <m.button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen((current) => !current)}
          whileTap={{ scale: 0.92 }}
        >
          {menuOpen ? <X /> : <Menu />}
        </m.button>

        <AnimatePresence>
          {menuOpen && (
            <m.nav
              id="mobile-menu"
              className="mobile-nav"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              {[
                ["Services", "#services"],
                ["Why Footprints", "#why"],
                ["How it works", "#process"],
                ["Carriers", "#carriers"],
                ["Move a load", "#quote"],
              ].map(([label, href], index) => (
                <m.a
                  href={href}
                  key={href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.035 }}
                >
                  <span>0{index + 1}</span>
                  {label}
                </m.a>
              ))}
            </m.nav>
          )}
        </AnimatePresence>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-registration" aria-hidden="true">
            <span>FB / 001</span>
            <span>GENERAL FREIGHT BROKERAGE</span>
          </div>

          <div className="hero-copy">
            <div className="eyebrow" data-hero-eyebrow>
              <span className="eyebrow-dot" />
              Built around the load
            </div>

            <h1 className="hero-title">
              <span className="sr-only">Every mile. Accounted for.</span>
              <span className="title-mask" aria-hidden="true">
                <span className="hero-word" data-hero-line>
                  Every mile.
                </span>
              </span>
              <span className="title-mask" aria-hidden="true">
                <span
                  className="hero-word hero-word--outline"
                  data-hero-line
                >
                  Accounted for.
                </span>
              </span>
            </h1>

            <div className="hero-support">
              <p data-hero-support>
                Footprints Brokerage LLC connects shippers with dependable
                carrier capacity and hands-on coordination—from pickup through
                proof of delivery.
              </p>
              <div className="hero-actions" data-hero-support>
                <MagneticButton href="#quote">
                  Get a freight quote
                </MagneticButton>
                <MagneticButton href="#carriers" variant="outline">
                  Become a carrier
                </MagneticButton>
              </div>
            </div>
          </div>

          <div className="hero-visual" data-hero-support>
            <div className="hero-map-shell">
              <RouteNetwork />
            </div>
          </div>

          <div className="scroll-cue" aria-hidden="true">
            <span>Scroll to route</span>
            <i />
          </div>
        </section>

        <section className="capability-band" aria-label="Freight capabilities">
          <div className="capability-track">
            <span>General freight</span>
            <i />
            <span>Full truckload</span>
            <i />
            <span>Partial &amp; LTL</span>
            <i />
            <span>Time-critical</span>
            <i />
            <span>Carrier coordination</span>
            <i />
            <span aria-hidden="true">General freight</span>
          </div>
        </section>

        <section className="manifesto section-pad" id="why">
          <div className="section-index" data-reveal>
            <span>01 / WHY FOOTPRINTS</span>
            <span>THE OPERATING PRINCIPLE</span>
          </div>

          <div className="manifesto-grid">
            <h2 data-reveal>
              A broker should do more than{" "}
              <em>
                book
                <svg viewBox="0 0 198 25" aria-hidden="true">
                  <path d="M3 17c51-11 126-12 191-7" />
                </svg>
              </em>{" "}
              the truck.
            </h2>
            <div className="manifesto-copy" data-reveal>
              <p>
                We stay close to the details, communicate clearly, and keep
                every handoff visible.
              </p>
              <div className="manifesto-note">
                <span>ONE POINT OF CONTACT</span>
                <MoveRight aria-hidden="true" />
                <span>ONE ACCOUNTABLE PATH</span>
              </div>
            </div>
          </div>

          <div className="promise-route" data-reveal>
            <div className="promise-line" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <article>
              <Route aria-hidden="true" />
              <span>01</span>
              <h3>Clear communication</h3>
              <p>Useful updates, direct answers, no handoff maze.</p>
            </article>
            <article>
              <ShieldCheck aria-hidden="true" />
              <span>02</span>
              <h3>Carrier-fit coordination</h3>
              <p>Capacity aligned with the freight, lane, and timing.</p>
            </article>
            <article>
              <PackageCheck aria-hidden="true" />
              <span>03</span>
              <h3>Delivery follow-through</h3>
              <p>Attention from pickup through confirmed delivery.</p>
            </article>
          </div>
        </section>

        <section className="services section-pad" id="services">
          <div className="services-header">
            <div className="section-index section-index--light" data-reveal>
              <span>02 / WHAT WE MOVE</span>
              <span>CAPACITY, FIT TO PURPOSE</span>
            </div>
            <h2 data-reveal>
              Capacity for the load{" "}
              <span className="orange-text">in front of you.</span>
            </h2>
          </div>

          <div className="services-list">
            {services.map((service) => (
              <m.article
                className="service-row"
                key={service.title}
                whileHover={{ x: 8 }}
                transition={{ type: "spring", stiffness: 320, damping: 26 }}
              >
                <span className="service-number">{service.number}</span>
                <span className="service-short">{service.short}</span>
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
                <span className="service-tag">{service.tag}</span>
                <ArrowDownRight aria-hidden="true" className="service-arrow" />
              </m.article>
            ))}
          </div>
        </section>

        <section className="process section-pad" id="process">
          <div className="process-head">
            <div className="section-index" data-reveal>
              <span>03 / HOW IT WORKS</span>
              <span>FROM REQUEST TO RECEIPT</span>
            </div>
            <div>
              <h2 data-reveal>
                Three checkpoints.
                <br />
                <span>No mystery.</span>
              </h2>
              <p data-reveal>
                A straightforward operating rhythm, with a real person staying
                close to the load.
              </p>
            </div>
          </div>

          <div className="process-layout">
            <div className="process-rail" aria-hidden="true">
              <span className="process-progress" />
              <span className="rail-origin">ORIGIN</span>
              <span className="rail-destination">DESTINATION</span>
            </div>
            <div className="process-steps">
              {steps.map((step) => (
                <article className="process-step" key={step.number}>
                  <span>{step.number}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.copy}</p>
                  </div>
                  <Check aria-hidden="true" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="carrier-band" id="carriers">
          <div className="carrier-stripe" aria-hidden="true">
            CARRIER PARTNERS / CARRIER PARTNERS / CARRIER PARTNERS /
          </div>
          <div className="carrier-content section-pad">
            <div className="carrier-icon" data-reveal aria-hidden="true">
              <span>F</span>
              <ArrowRight />
              <span>B</span>
            </div>
            <div>
              <span className="carrier-kicker" data-reveal>
                BUILT ON BOTH SIDES OF THE DOCK
              </span>
              <h2 data-reveal>
                Good freight moves on{" "}
                <span>strong partnerships.</span>
              </h2>
            </div>
            <div className="carrier-copy" data-reveal>
              <p>
                Reliable carriers are central to every successful shipment.
                Work with a brokerage that values clear expectations,
                responsive communication, and repeat relationships.
              </p>
              <MagneticButton href="#quote" variant="ink">
                Partner with Footprints
              </MagneticButton>
            </div>
          </div>
        </section>

        <section className="quote-section section-pad" id="quote">
          <div className="quote-heading">
            <div className="section-index section-index--light" data-reveal>
              <span>04 / START A ROUTE</span>
              <span>READY WHEN YOU ARE</span>
            </div>
            <h2 data-reveal>
              Where does your next load{" "}
              <span className="orange-text">need to go?</span>
            </h2>
          </div>

          <div className="quote-grid">
            <div className="quote-aside" data-reveal>
              <p>
                Share the basics. We’ll take it from there with a clear,
                hands-on conversation about your freight.
              </p>
              <div className="route-ticket">
                <span>REQUEST TYPE</span>
                <strong>GENERAL FREIGHT</strong>
                <span>STATUS</span>
                <strong className="route-ready">
                  <i /> READY TO ROUTE
                </strong>
                <span>COORDINATION</span>
                <strong>HUMAN-LED</strong>
              </div>
            </div>

            <form className="quote-form" onSubmit={handleSubmit} data-reveal>
              <div className="field-pair">
                <label>
                  <span>Your name</span>
                  <Input
                    name="name"
                    autoComplete="name"
                    placeholder="Jane Smith"
                    required
                  />
                </label>
                <label>
                  <span>Company</span>
                  <Input
                    name="company"
                    autoComplete="organization"
                    placeholder="Company name"
                    required
                  />
                </label>
              </div>
              <div className="field-pair">
                <label>
                  <span>Email</span>
                  <Input
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="jane@company.com"
                    required
                  />
                </label>
                <label>
                  <span>Phone</span>
                  <Input
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="(000) 000-0000"
                  />
                </label>
              </div>
              <div className="field-pair">
                <label>
                  <span>Origin</span>
                  <Input name="origin" placeholder="City, state" required />
                </label>
                <label>
                  <span>Destination</span>
                  <Input
                    name="destination"
                    placeholder="City, state"
                    required
                  />
                </label>
              </div>
              <label>
                <span>Freight details</span>
                <Textarea
                  name="details"
                  placeholder="Commodity, dimensions, weight, timing, and any special requirements"
                  required
                />
              </label>

              <div className="form-submit-row">
                <m.div whileTap={{ scale: 0.98 }}>
                  <Button type="submit" variant="cream" size="lg">
                    Start the route
                    <ArrowRight aria-hidden="true" size={17} />
                  </Button>
                </m.div>
                <span>Pickup-to-delivery coordination starts here.</span>
              </div>

              <AnimatePresence>
                {submitted && (
                  <m.div
                    className="form-success"
                    role="status"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <Check aria-hidden="true" />
                    <span>
                      Route details captured. Connect this form to your inbox or
                      CRM to receive live requests.
                    </span>
                  </m.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-top">
          <Logo inverted />
          <a href="#top" className="back-top">
            Back to top
            <ArrowRight aria-hidden="true" />
          </a>
        </div>
        <div className="footer-wordmark" aria-hidden="true">
          FOOTPRINTS
        </div>
        <div className="footer-bottom">
          <span>GENERAL FREIGHT BROKERAGE</span>
          <span>EVERY MILE, ACCOUNTED FOR.</span>
          <span>© {new Date().getFullYear()} FOOTPRINTS BROKERAGE LLC</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
