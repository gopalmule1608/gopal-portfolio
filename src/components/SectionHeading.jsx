/**
 * "Scene 01 / About" label + large title. Revealed by GSAP via data-reveal.
 */
import { mono } from "../lib/ui";

export default function SectionHeading({
  scene,
  label,
  id,
  maxWidth = "max-w-[16ch]",
  children,
}) {
  return (
    <>
      <p
        data-reveal
        className={`${mono} mb-[1.2rem] flex items-center gap-4 text-electric after:h-px after:flex-1 after:bg-line after:content-['']`}
      >
        {scene} <em className="text-muted not-italic">/ {label}</em>
      </p>
      <h2
        data-reveal
        id={id}
        className={`mb-[clamp(2rem,5vw,4rem)] ${maxWidth} font-display text-[length:clamp(2.2rem,6vw,5rem)] leading-none font-extrabold tracking-[-0.035em]`}
      >
        {children}
      </h2>
    </>
  );
}
