import Link from "next/link";
import Navbar from "../components/Navbar";
import { Suspense } from "react";
import LandingVideo from "../components/LandingVideo";

const commodities = [
  ["🌾", "Rice", "from-primary-light/30 to-primary-green/10"],
  ["🫘", "Beans", "from-amber-100/70 to-primary-light/20"],
  ["🌶️", "Pepper", "from-orange-100/70 to-primary-light/20"],
  ["🥔", "Yam", "from-stone-100 to-primary-light/20"],
  ["🌽", "Maize", "from-yellow-100/70 to-primary-light/20"],
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground transition-colors duration-300">
      <Navbar />
      <main className="flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 xl:px-10">
        <section className="hero-glow relative mx-auto max-w-5xl overflow-hidden rounded-4xl px-4 py-14 text-center sm:px-8 sm:py-20">
          <div className="floating-soft pointer-events-none absolute -right-8 top-8 h-28 w-28 rounded-full bg-primary-light/20 blur-3xl" />
          <div className="floating-soft pointer-events-none absolute -left-10 bottom-0 h-32 w-32 rounded-full bg-primary-green/10 blur-3xl [animation-delay:1.5s]" />
          <span className="relative inline-flex items-center gap-2 rounded-full border border-primary-green/15 bg-primary-green/10 px-3 py-1 text-xs font-bold text-primary-green">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary-green" />{" "}
            Nigerian food-price intelligence
          </span>
          <h1 className="hero-title relative mt-5 text-[clamp(2.5rem,6vw,5.25rem)] font-extrabold tracking-tight text-text-main">
            Know the price.
            <br />
            <span className="text-primary-green">See what&apos;s coming.</span>
          </h1>
          <p className="relative mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-text-muted sm:text-base">
            How Market? helps you explore Nigerian food-price movement and model
            estimates in one clear, focused workspace.
          </p>
          <div>
            {/* Client component handles unmute/play user gesture */}
            <Suspense>
              <LandingVideo src="/landing.mp4" poster="/landing-poster.svg" />
            </Suspense>
          </div>
          <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/dashboard"
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-primary-green px-6 py-3 text-sm font-bold text-white shadow-[0_10px_24px_rgba(46,125,50,0.2)] transition-all hover:-translate-y-0.5 hover:bg-primary-hover"
            >
              Open dashboard{" "}
              <span className="ml-2" aria-hidden="true">
                →
              </span>
            </Link>
            <a
              href="#how-it-works"
              className="inline-flex min-h-11 items-center justify-center rounded-xl border border-border-color bg-card-bg/70 px-6 py-3 text-sm font-bold text-text-main transition-all hover:-translate-y-0.5 hover:border-primary-green/40"
            >
              How it works
            </a>
          </div>
        </section>

        <section className="mx-auto mt-8 grid w-full max-w-350 gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-10">
          <div className="rounded-3xl border border-border-color bg-card-bg p-6 shadow-[0_18px_50px_rgba(26,37,44,0.07)] sm:p-8">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary-green">
              Market intelligence, simplified
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-text-main sm:text-3xl">
              A clearer view of what food prices may do next.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-text-muted">
              Start from the public landing page, then open the forecasting
              dashboard when you are ready to explore a commodity and location.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 text-xs text-text-muted">
              <div className="rounded-xl border border-border-color bg-background/70 p-3">
                <span className="mb-2 block h-2 w-8 rounded-full bg-primary-green" />
                Historical movement
              </div>
              <div className="rounded-xl border border-border-color bg-background/70 p-3">
                <span className="mb-2 block h-2 w-8 rounded-full border-t-2 border-dashed border-primary-hover" />
                Forecast direction
              </div>
            </div>
          </div>
          <div className="relative min-h-72 overflow-hidden rounded-3xl border border-border-color bg-linear-to-br from-background via-card-bg to-primary-light/10 p-5 shadow-[0_18px_50px_rgba(26,37,44,0.07)] sm:p-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-text-muted">
                  How Market?
                </p>
                <p className="mt-1 text-sm font-semibold text-text-main">
                  A focused forecasting workspace
                </p>
              </div>
              <span className="rounded-full bg-primary-green/10 px-2.5 py-1 text-[10px] font-bold text-primary-green">
                PREVIEW
              </span>
            </div>
            <div className="relative mt-10 h-36 sm:h-44">
              <div className="absolute inset-x-0 top-1/4 border-t border-dashed border-border-color" />
              <div className="absolute inset-x-0 top-2/4 border-t border-dashed border-border-color" />
              <div className="absolute inset-x-0 top-3/4 border-t border-dashed border-border-color" />
              <div className="trend-line absolute inset-x-0 top-1/2 h-12 -translate-y-1/2 opacity-90" />
              <div className="absolute bottom-0 left-1/2 top-0 border-r border-dashed border-primary-green/30" />
              <span className="absolute bottom-0 left-1/2 translate-x-2 translate-y-5 text-[10px] font-semibold text-text-muted">
                Forecast begins
              </span>
            </div>
            <div className="mt-8 flex justify-between text-[10px] font-medium text-text-muted">
              <span>Recent months</span>
              <span>Future horizon</span>
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto mt-12 w-full max-w-350 sm:mt-16">
          <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-8">
            <div className="rounded-3xl border border-border-color bg-card-bg p-6 shadow-[0_12px_30px_rgba(26,37,44,0.05)] sm:p-8">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary-green">
                Why How Market?
              </span>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-text-main sm:text-3xl">
                Built for the way Nigerian markets move.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-text-muted">
                A focused experience for people who need a clearer view of
                food-price movement without unnecessary complexity.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  [
                    "01",
                    "Data-driven",
                    "See historical movement before looking ahead.",
                  ],
                  [
                    "02",
                    "Nigeria-focused",
                    "Explore supported commodities and locations.",
                  ],
                  [
                    "03",
                    "Forecast-oriented",
                    "Compare current estimates with future direction.",
                  ],
                  [
                    "04",
                    "Easy to use",
                    "Select, predict, and understand the result.",
                  ],
                ].map(([number, title, description]) => (
                  <div
                    key={number}
                    className="rounded-2xl border border-border-color bg-background/70 p-3.5"
                  >
                    <span className="text-[10px] font-bold text-primary-green">
                      {number}
                    </span>
                    <h3 className="mt-1 text-sm font-bold text-text-main">
                      {title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-text-muted">
                      {description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="min-w-0 rounded-3xl border border-border-color bg-card-bg p-6 shadow-[0_12px_30px_rgba(26,37,44,0.05)] sm:p-8">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary-green">
                Commodity explorer
              </span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-text-main">
                Supported market focus.
              </h2>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {commodities.map(([icon, name, tone]) => (
                  <div
                    key={name}
                    className={`rounded-2xl border border-border-color bg-linear-to-br ${tone} p-4 transition-all hover:-translate-y-1 hover:shadow-md`}
                  >
                    <span className="text-2xl" aria-hidden="true">
                      {icon}
                    </span>
                    <h3 className="mt-6 text-sm font-bold text-text-main">
                      {name}
                    </h3>
                    <p className="mt-1 text-[11px] text-text-muted">
                      Forecast-ready
                    </p>
                  </div>
                ))}
              </div>
              <Link
                href="/dashboard"
                className="mt-6 inline-flex text-sm font-bold text-primary-green hover:text-primary-hover"
              >
                Explore the dashboard →
              </Link>
            </div>
          </div>
        </section>

        <section
          id="how-it-works"
          className="mx-auto mt-12 grid w-full max-w-350 gap-5 sm:mt-16 md:grid-cols-3"
        >
          {[
            [
              "01",
              "Choose a market",
              "Select a supported food commodity and Nigerian location.",
            ],
            [
              "02",
              "Request a forecast",
              "Set a forecast horizon and send the request from the dashboard.",
            ],
            [
              "03",
              "Read the direction",
              "Compare historical movement with the model estimate.",
            ],
          ].map(([number, title, description]) => (
            <div
              key={number}
              className="rounded-2xl border border-border-color bg-card-bg p-5"
            >
              <span className="text-xs font-bold text-primary-green">
                {number}
              </span>
              <h2 className="mt-2 text-lg font-bold text-text-main">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">
                {description}
              </p>
            </div>
          ))}
        </section>
      </main>
      <footer className="mt-10 border-t border-border-color bg-card-bg py-8 sm:py-10">
        <div className="mx-auto grid w-full max-w-370 gap-8 px-4 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8 xl:px-10">
          <div>
            <p className="text-lg font-extrabold tracking-tight text-text-main">
              How Market<span className="text-primary-green">?</span>
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-text-muted">
              A focused workspace for exploring Nigerian food-price movement and
              future direction.
            </p>
          </div>
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-text-main">
              Explore
            </h2>
            <div className="mt-3 flex flex-col items-start gap-2 text-sm text-text-muted">
              <Link href="/dashboard" className="hover:text-primary-green">
                Dashboard
              </Link>
              <a href="#how-it-works" className="hover:text-primary-green">
                How It Works
              </a>
              <a href="#about" className="hover:text-primary-green">
                About
              </a>
            </div>
          </div>
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-text-main">
              Preview access
            </h2>
            <div className="mt-3 flex flex-col items-start gap-2 text-sm text-text-muted">
              <Link href="/login" className="hover:text-primary-green">
                Login
              </Link>
              <Link href="/signup" className="hover:text-primary-green">
                Sign Up
              </Link>
              <span className="pt-1 text-xs text-text-muted/75">
                Authentication coming soon
              </span>
            </div>
          </div>
          <div className="border-t border-border-color pt-5 text-xs text-text-muted md:col-span-3">
            <p>
              © {new Date().getFullYear()} Developed for educational and
              demonstration purposes.
            </p>
            <p className="mt-2">
              Data sources: Simulated based on public Nigerian commodity market
              rates.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
