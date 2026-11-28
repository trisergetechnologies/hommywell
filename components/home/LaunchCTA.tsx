import Link from "next/link";

export default function LaunchCTA() {
  return (
    <section className="bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-accent px-8 py-14 text-white sm:px-14 sm:py-16">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 animate-hw-blob rounded-full bg-white/10" />
          <div className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 animate-hw-blob rounded-full bg-ink/15 [animation-delay:4s]" />

          <div className="relative z-10 flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-ink/20 px-3 py-1 text-xs font-bold uppercase tracking-[0.22em] text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-white animate-hw-pulse" />
                Launch week · Ends soon
              </span>
              <h2 className="font-display mt-4 max-w-md text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                Be first to upgrade your home.
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex h-14 shrink-0 items-center justify-center rounded-xl bg-ink px-8 text-sm font-bold uppercase tracking-[0.1em] text-white transition hover:bg-white hover:text-ink active:scale-[0.98]"
            >
              Shop now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
