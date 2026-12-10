import SectionHeading from "../components/SectionHeading";
import { site } from "../data/site";
import { alt, grad, mono, scene, wrap } from "../lib/ui";

const sprocket =
  "absolute inset-x-0 h-[0.85rem] bg-[repeating-linear-gradient(90deg,transparent_0_0.6rem,rgba(248,250,252,.16)_0.6rem_1.4rem,transparent_1.4rem_2rem)]";

const cellPad = "p-[clamp(1.4rem,3vw,2.4rem)]";

export default function Education() {
  return (
    <section
      id="education"
      className={`${scene} ${alt}`}
      aria-labelledby="t-education"
    >
      <div className={wrap}>
        <SectionHeading label="Education" id="t-education">
          Education &amp; Learning
        </SectionHeading>

        <div data-reveal>
          <div className="relative -rotate-[0.8deg] rounded-[0.4rem] bg-[#04070d] py-[1.7rem] shadow-[inset_0_0_0_1px_var(--color-line),0_40px_90px_-40px_#000]">
            <i className={`${sprocket} top-[0.45rem]`} aria-hidden="true" />
            <i className={`${sprocket} bottom-[0.45rem]`} aria-hidden="true" />
            <div className="grid grid-cols-[1.4fr_1fr] gap-4 px-[1.4rem] max-[900px]:grid-cols-1">
              <div
                className={`relative ${cellPad} rounded-[0.8rem] bg-[linear-gradient(150deg,rgba(59,130,246,.1),rgba(139,92,246,.13))] shadow-[inset_0_0_0_1px_rgba(255,255,255,.07)]`}
              >
                <span className={`${mono} text-electric`}>Current</span>
                <h3 className="mt-[0.6rem] mb-[0.3rem] font-display text-[length:clamp(1.4rem,2.8vw,2.2rem)] leading-[1.12] font-extrabold tracking-[-0.025em]">
                  Bachelor of Computer Applications (BCA Science)
                </h3>
                <p className="m-0 text-muted">Third Year</p>
                <div className="mt-[1.6rem] inline-flex items-baseline gap-[0.9rem] rounded-2xl bg-black/35 px-[1.3rem] py-[0.8rem] shadow-[inset_0_0_0_1px_var(--color-line)]">
                  <span className={`${mono} text-muted`}>Current CGPA</span>
                  <b
                    className={`font-display text-[2.6rem] leading-none font-extrabold ${grad}`}
                  >
                    {site.cgpa}
                  </b>
                </div>
              </div>
              {/* TODO: add college name, dates and graduation year */}
              <div
                className={`grid place-content-center rounded-[0.8rem] border border-dashed border-muted/25 ${cellPad} text-center text-muted`}
              >
                <span className={mono}>
                  Shivchhatrapati College – Chhatrapati Sambhajinagar
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
