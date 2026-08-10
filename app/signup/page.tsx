import Link from "next/link";
import Navbar from "../../components/Navbar";

export default function SignupPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-12 sm:px-6 lg:px-8">
        <div className="hero-glow pointer-events-none absolute inset-x-0 top-0 h-80 opacity-80" />
        <section className="relative w-full max-w-md rounded-3xl border border-border-color bg-card-bg p-6 shadow-[0_18px_50px_rgba(26,37,44,0.08)] sm:p-8">
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary-green">
              Join the preview
            </span>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-text-main">
              Create your How Market? account
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-text-muted">
              Prepare a personal space for tracking the Nigerian food-price
              signals you care about.
            </p>
          </div>

          <div className="mb-6 rounded-2xl border border-primary-green/20 bg-primary-green/10 p-4 text-sm text-text-muted">
            Authentication is coming soon. No account or password is stored by
            this preview.
          </div>

          <form className="space-y-5">
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-xs font-bold uppercase tracking-wider text-text-muted"
              >
                Full name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
                className="w-full rounded-xl border border-border-color bg-background px-4 py-3 text-sm text-text-main outline-none transition focus:border-primary-green focus:ring-2 focus:ring-primary-green/20"
              />
            </div>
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
            <button
              type="button"
              className="w-full rounded-xl bg-linear-to-r from-primary-green to-primary-hover px-4 py-3.5 text-sm font-bold text-white shadow-[0_10px_20px_rgba(46,125,50,0.2)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_26px_rgba(46,125,50,0.25)]"
            >
              Authentication coming soon
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-text-muted">
            Already exploring?{" "}
            <Link
              href="/login"
              className="font-bold text-primary-green hover:text-primary-hover"
            >
              View sign in
            </Link>
          </p>
        </section>
      </main>
    </div>
  );
}
