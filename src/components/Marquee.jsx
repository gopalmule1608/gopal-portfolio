import { marqueeWords } from "../data/skills";

export default function Marquee() {
  // Duplicated once so the -50% translate loops seamlessly.
  const items = [...marqueeWords, ...marqueeWords];
  return (
    <div
      className="relative z-3 -mt-6 mb-4 -rotate-[1.2deg] scale-[1.02] overflow-hidden bg-linear-90 from-brand to-violet py-[1.1rem] shadow-[0_20px_60px_-20px_rgba(99,102,241,.7)]"
      aria-hidden="true"
    >
      <div className="flex w-max animate-slide motion-reduce:animate-none">
        {items.map((word, i) => (
          <span
            key={`${word}-${i}`}
            className="flex items-center gap-[2.8rem] px-[1.4rem] font-display text-[length:clamp(1.1rem,2.2vw,1.7rem)] font-extrabold tracking-[0.04em] whitespace-nowrap uppercase after:text-[0.9em] after:opacity-70 after:content-['✦']"
          >
            {word}
          </span>
        ))}
      </div>
    </div>
  );
}
