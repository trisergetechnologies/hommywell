import { BadgeCheck, Gauge, HandCoins, Sparkles } from "lucide-react";

const values = [
  {
    icon: Sparkles,
    title: "Designed, not just built",
    copy: "Every product is designed around real Indian homes — not an afterthought import.",
  },
  {
    icon: Gauge,
    title: "Performance you can feel",
    copy: "Faster heating, stronger airflow, brighter light — tested before it ships.",
  },
  {
    icon: HandCoins,
    title: "Honest, launch-day pricing",
    copy: "No inflated MRPs. What you see at launch is the real, fair price.",
  },
  {
    icon: BadgeCheck,
    title: "Backed, end to end",
    copy: "1-year warranty, responsive support, and easy returns — always.",
  },
];

export default function WhyHommywell() {
  return (
    <section className="bg-ink py-20 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">
          Why Hommywell
        </p>
        <h2 className="font-display mt-3 max-w-xl text-3xl font-extrabold tracking-tight sm:text-4xl">
          A new standard for home appliances.
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: Icon, title, copy }) => (
            <div
              key={title}
              className="group border-t border-white/15 pt-6 transition hover:border-accent/60"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/15 text-accent transition duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:text-white">
                <Icon size={20} strokeWidth={2} />
              </span>
              <h3 className="font-display mt-5 text-lg font-bold text-white">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                {copy}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
