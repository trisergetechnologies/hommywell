import Link from "next/link";

export default function LaunchCTA() {
  return (
    <section className="bg-white">
      <div className="relative overflow-hidden bg-accent px-6 py-24 text-white sm:px-10 sm:py-32">
        <div className="pointer-events-none absolute inset-x-0 top-8 overflow-hidden opacity-10">
          <div className="flex w-max animate-hw-marquee">
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className="font-display shrink-0 px-4 text-[12vw] font-extrabold leading-none tracking-tighter whitespace-nowrap"
              >
                HOMMYWELL
              </span>
            ))}
          </div>
        </div>

        <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-white/75">
              Ready when you are
            </p>
            <h2 className="font-display mt-4 max-w-[12ch] text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-[0.95] tracking-[-0.03em]">
              Upgrade the room that needs it most.
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex h-14 shrink-0 items-center justify-center bg-ink px-10 text-sm font-bold uppercase tracking-[0.14em] text-white transition hover:bg-white hover:text-ink"
          >
            Shop now
          </Link>
        </div>
      </div>
    </section>
  );
}
