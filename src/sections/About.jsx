import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { slateCells } from "../data/site";
import { grad, mono, scene, wrap } from "../lib/ui";

export default function About() {
  return (
    <section id="about" className={scene} aria-labelledby="t-about">
      <div className={wrap}>
        <SectionHeading label="About" id="t-about">
          Behind The Code
        </SectionHeading>

        <div className="grid grid-cols-2 items-center gap-[clamp(2rem,6vw,6rem)] max-[900px]:grid-cols-1">
          <div data-reveal>
            <p className="mb-[1.2rem] text-[1.3rem] text-ink">
              I&apos;m Gopal Mule, a BCA Science student and MERN Stack
              Developer. I enjoy transforming ideas into functional, responsive
              and engaging web applications.
            </p>
            <p className="mb-[1.2rem] text-[1.12rem] text-muted">
              My development journey focuses on frontend experiences, backend
              development, databases and modern development tools. I&apos;m
              continuously improving my skills by building real-world projects.
            </p>
          </div>

          {/* GSAP reveals the wrapper; Framer handles the tilt on the inner slate. */}
          <div data-reveal>
            <motion.div
              className="group overflow-hidden rounded-[1.4rem] bg-card shadow-[inset_0_0_0_1px_var(--color-line),0_40px_80px_-30px_#000]"
              role="group"
              aria-label="Quick facts"
              initial={{ rotate: -1.6 }}
              whileHover={{ rotate: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 18 }}
            >
              <div className="h-[2.6rem] origin-bottom-left bg-[repeating-linear-gradient(-55deg,var(--color-ink)_0_1.4rem,#0b1120_1.4rem_2.8rem)] opacity-92 transition-transform duration-[450ms] ease-[cubic-bezier(.3,1.6,.5,1)] group-hover:-rotate-4" />
              <dl className="m-0 grid grid-cols-2">
                {slateCells.map((cell) => (
                  <div
                    className="px-[1.4rem] py-5 shadow-[inset_0_-1px_0_var(--color-line),inset_-1px_0_0_var(--color-line)]"
                    key={cell.label}
                  >
                    <dt className={`${mono} mb-[0.35rem] text-muted`}>{cell.label}</dt>
                    <dd
                      className={`m-0 font-display font-bold whitespace-pre-line ${
                        cell.big ? `text-[2.6rem] leading-none ${grad}` : "text-[1.25rem]"
                      }`}
                    >
                      {cell.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
