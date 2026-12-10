import SectionHeading from "../components/SectionHeading";
import { skillGroups } from "../data/skills";
import { alt, mono, scene, wrap } from "../lib/ui";

export default function Skills() {
  return (
    <section id="skills" className={`${scene} ${alt}`} aria-labelledby="t-skills">
      <div className={wrap}>
        <SectionHeading label="Skills" id="t-skills">
          Technologies I Work With
        </SectionHeading>

        {/* data-stagger: GSAP staggers each category row in. */}
        <div data-stagger>
          {skillGroups.map((group) => (
            <div
              className="grid grid-cols-[13rem_1fr] gap-6 border-t border-line py-8 last:border-b max-[900px]:grid-cols-1 max-[900px]:gap-[0.6rem]"
              key={group.label}
            >
              <h3 className={`${mono} m-0 pt-[0.7rem] font-normal text-electric max-[900px]:pt-0`}>
                {group.label}
                <em className="mt-[0.3rem] block tracking-[0.12em] text-muted not-italic">
                  {group.hint}
                </em>
              </h3>
              <ul className="group/techs flex flex-wrap gap-x-[2.2rem] gap-y-[0.4rem]">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex cursor-default items-center gap-3 font-display text-[length:clamp(1.5rem,3.4vw,2.7rem)] font-bold tracking-[-0.02em] transition duration-300 group-hover/techs:opacity-30 hover:translate-x-[6px] hover:opacity-100"
                  >
                    <img
                      className={`size-[0.95em] flex-none ${
                        skill.invert
                          ? "invert"
                          : "drop-shadow-[0_0_14px_rgba(96,165,250,.35)]"
                      }`}
                      src={skill.logo}
                      alt=""
                      width="40"
                      height="40"
                      loading="lazy"
                      decoding="async"
                    />
                    {skill.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
