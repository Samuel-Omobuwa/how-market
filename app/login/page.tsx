import Link from "next/link";
import Navbar from "../../components/Navbar";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-12 sm:px-6 lg:px-8">
        <div className="hero-glow pointer-events-none absolute inset-x-0 top-0 h-80 opacity-80" />
        <section className="relative w-full max-w-md rounded-3xl border border-border-color bg-card-bg p-6 shadow-[0_18px_50px_rgba(26,37,44,0.08)] sm:p-8">
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary-green">
              Welcome back
            </span>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-text-main">
              Sign in to How Market?
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-text-muted">
              Save your forecasting workspace and return to the market insights
              that matter to you.
            </p>
          </div>

          <div className="mb-6 rounded-2xl border border-primary-green/20 bg-primary-green/10 p-4 text-sm text-text-muted">
            Authentication is coming soon. This screen is a visual preview only.
          </div>

          <form className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-xs font-bold uppercase tracking-wider text-text-muted"
              >
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                className="w-full rounded-xl border border-border-color bg-background px-4 py-3 text-sm text-text-main outline-none transition focus:border-primary-green focus:ring-2 focus:ring-primary-green/20"
              />
            </div>
            <div>
              <div className="mb-2 flex items-center justify-between gap-3">
                <label
                  htmlFor="password"
                  className="block text-xs font-bold uppercase tracking-wider text-text-muted"
                >
                  Password
                </label>
                <span className="text-xs text-text-muted">Coming soon</span>
              </div>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="••••••••"
                className="w-full rounded-xl border border-border-color bg-background px-4 py-3 text-sm text-text-main outline-none transition focus:border-primary-green focus:ring-2 focus:ring-primary-green/20"
              />
            </div>
            <Link
              href="/dashboard"
              className="inline-flex w-full justify-center rounded-xl bg-linear-to-r from-primary-green to-primary-hover px-4 py-3.5 text-sm font-bold text-white shadow-[0_10px_20px_rgba(46,125,50,0.2)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_26px_rgba(46,125,50,0.25)]"
            >
              Continue to dashboard preview
            </Link>
          </form>

          <p className="mt-7 text-center text-sm text-text-muted">
            New to How Market?{" "}
            <Link
              href="/signup"
              className="font-bold text-primary-green hover:text-primary-hover"
            >
              Create a preview account
            </Link>
          </p>
        </section>
      </main>
    </div>
  );
}
