const stats = [
  "Pan-India delivery",
  "COD available",
  "1-year warranty",
  "Launch offers live",
  "Free shipping over ₹999",
];

export default function SocialProof() {
  const loop = [...stats, ...stats];

  return (
    <div className="overflow-hidden border-y border-ink/10 bg-white py-4">
      <div className="flex w-max animate-hw-marquee [animation-duration:32s]">
        {[loop, loop].map((set, setIdx) => (
          <div key={setIdx} className="flex shrink-0 items-center">
            {set.map((item, i) => (
              <span
                key={`${setIdx}-${i}`}
                className="flex items-center gap-4 px-6 text-[11px] font-bold uppercase tracking-[0.22em] text-ink/70 whitespace-nowrap"
              >
                {item}
                <span className="text-accent">/</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
