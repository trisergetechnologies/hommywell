const stats = [
  "10,000+ homes upgrading",
  "4.8★ average rating",
  "Pan-India delivery",
  "COD available everywhere",
  "1-year warranty, always",
  "Launch week offers live",
];

export default function SocialProof() {
  const loop = [...stats, ...stats];

  return (
    <div className="overflow-hidden border-y border-line bg-white py-5">
      <div className="flex w-max animate-hw-marquee [animation-duration:28s]">
        {[loop, loop].map((set, setIdx) => (
          <div key={setIdx} className="flex shrink-0 items-center">
            {set.map((item, i) => (
              <span
                key={`${setIdx}-${i}`}
                className="flex items-center gap-3 px-6 text-sm font-bold text-ink whitespace-nowrap"
              >
                {item}
                <span className="text-accent">●</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
