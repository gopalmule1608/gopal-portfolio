import { motion } from "framer-motion";
import Button from "../components/Button";
import SectionHeading from "../components/SectionHeading";
import { projects } from "../data/projects";
import { mono, scene, wrap } from "../lib/ui";

const chip =
  "rounded-full bg-white/3 px-[0.8rem] py-[0.3rem] text-[0.76rem] text-muted shadow-[inset_0_0_0_1px_var(--color-line)]";

function ProjectCard({ project }) {
  return (
    <motion.article
      className="group relative flex w-full flex-col overflow-hidden rounded-[1.8rem] bg-[linear-gradient(160deg,rgba(16,24,39,.9),rgba(16,24,39,.5))] shadow-[inset_0_0_0_1px_var(--color-line),0_40px_80px_-40px_#000] transition-shadow duration-500 hover:shadow-[inset_0_0_0_1px_rgba(96,165,250,.35),0_40px_90px_-30px_rgba(59,130,246,.45)]"
      whileHover={{ y: -10 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
    >
      <div className="relative m-4 mb-0 aspect-[16/10] overflow-hidden rounded-2xl bg-bg-2 shadow-[inset_0_0_0_1px_var(--color-line)]">
        <div className="flex gap-[0.4rem] px-[0.9rem] py-[0.7rem] shadow-[0_1px_0_var(--color-line)]">
          <i className="size-[0.6rem] rounded-full bg-muted/30" />
          <i className="size-[0.6rem] rounded-full bg-muted/30" />
          <i className="size-[0.6rem] rounded-full bg-muted/30" />
        </div>
        <div className="absolute inset-x-0 top-[2.1rem] bottom-0 grid place-items-center bg-[repeating-linear-gradient(45deg,transparent_0_14px,rgba(96,165,250,.05)_14px_15px),linear-gradient(135deg,rgba(59,130,246,.12),rgba(139,92,246,.16))] text-center">
          {project.image ? (
            <img
              className="absolute inset-0 size-full object-cover"
              src={project.image}
              alt={`${project.title} screenshot`}
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div>
              <b className="block font-display text-[length:clamp(4rem,9vw,7rem)] leading-[0.9] font-extrabold text-transparent transition-all duration-500 [-webkit-text-stroke:1px_rgba(248,250,252,.3)] group-hover:[-webkit-text-stroke-color:var(--color-electric)] group-hover:[text-shadow:0_0_50px_rgba(96,165,250,.5)]">
                {project.id}
              </b>
              <small className={`${mono} mt-[0.7rem] block text-muted`}>
                Screenshot coming soon
              </small>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col px-[1.8rem] pt-[1.6rem] pb-8">
        <span className={`${mono} text-electric`}>Project {project.id}</span>
        <h3 className="mt-[0.4rem] mb-[0.6rem] font-display text-[length:clamp(1.6rem,2.6vw,2.2rem)] leading-[1.1] font-extrabold tracking-[-0.025em]">
          {project.title}
        </h3>
        <p className="m-0 text-muted">{project.description}</p>

        <ul className="mt-[1.1rem] flex flex-wrap gap-2" aria-label="Technology stack">
          {project.stack.length ? (
            project.stack.map((tech) => (
              <li key={tech} className={chip}>
                {tech}
              </li>
            ))
          ) : (
            <li className={chip}>Tech stack to be added</li>
          )}
        </ul>

        <div className="mt-auto flex flex-wrap gap-[0.9rem] pt-[1.8rem]">
          <Button href={project.liveUrl} external disabled={!project.liveUrl}>
            View Project ↗
          </Button>
          <Button
            href={project.repoUrl}
            external
            variant="g"
            disabled={!project.repoUrl}
          >
            GitHub
          </Button>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className={scene} aria-labelledby="t-projects">
      <div className={wrap}>
        <SectionHeading label="Now showing" id="t-projects">
          Things I&apos;ve Built
        </SectionHeading>

        {/* GSAP staggers these wrapper divs; Framer hovers the card inside. */}
        <div
          data-stagger
          className="grid grid-cols-2 gap-[clamp(1.2rem,3vw,2.2rem)] max-[900px]:grid-cols-1"
        >
          {projects.map((project) => (
            <div key={project.id} className="flex">
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
