const items = [
  "🔥 LAUNCH WEEK",
  "FLAT 20% OFF SITEWIDE",
  "FREE DELIVERY, PAN INDIA",
  "COD AVAILABLE",
  "NEW BRAND, HOMMYWELL",
  "1 YEAR WARRANTY ON ALL PRODUCTS",
];

export default function LaunchBar() {
  const loop = [...items, ...items];

  return (
    <div className="overflow-hidden bg-accent py-2.5 text-white">
      <div className="flex w-max animate-hw-marquee">
        {[loop, loop].map((set, setIdx) => (
          <div key={setIdx} className="flex shrink-0 items-center">
            {set.map((item, i) => (
              <span
                key={`${setIdx}-${i}`}
                className="flex items-center gap-2 px-6 text-xs font-bold uppercase tracking-[0.16em] whitespace-nowrap"
              >
                {item}
                <span className="text-white/50">•</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
