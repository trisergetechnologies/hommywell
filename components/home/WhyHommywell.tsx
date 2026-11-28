const lines = [
  {
    title: "Built for Indian homes",
    copy: "Not an afterthought import — designed around real rooms, voltage, and daily use.",
  },
  {
    title: "Performance you feel",
    copy: "Faster heat. Stronger airflow. Cleaner light. Specs that show up in the room.",
  },
  {
    title: "Honest pricing",
    copy: "Launch prices without inflated MRP theatre. What you see is what it costs.",
  },
];

export default function WhyHommywell() {
  return (
    <section className="border-t border-white/10 bg-ink py-20 text-white sm:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-accent">
          Why Hommywell
        </p>
        <h2 className="font-display mt-4 max-w-[14ch] text-[clamp(2rem,4.5vw,3.5rem)] font-extrabold leading-[1.05] tracking-tight">
          A quieter kind of premium.
        </h2>

        <div className="mt-14 grid gap-0 border-t border-white/15 md:grid-cols-3">
          {lines.map((item) => (
            <div
              key={item.title}
              className="border-b border-white/15 py-8 md:border-b-0 md:border-r md:px-8 md:py-10 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
            >
              <h3 className="font-display text-xl font-bold tracking-tight">
                {item.title}
              </h3>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/50">
                {item.copy}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
