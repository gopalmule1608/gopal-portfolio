import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import Button from "../components/Button";
import { GitHubIcon, LinkedInIcon } from "../components/Icons";
import { badgeText } from "../data/skills";
import { roles, site } from "../data/site";
import { playHeroIntro, setupPointerParallax } from "../animations/heroAnimations";
import useReducedMotion from "../hooks/useReducedMotion";
import { grad, mono, rec, wrap } from "../lib/ui";

const corner =
  "pointer-events-none absolute z-4 size-8 border-2 drop-shadow-[0_0_8px_rgba(96,165,250,.8)]";
const hud = "absolute z-3 font-mono text-[0.64rem] tracking-[0.16em] uppercase";
const hudShadow = "[text-shadow:0_1px_8px_rgba(0,0,0,.6)]";

// Typing role text. Isolated so keystrokes don't re-render the hero.
function RoleText({ reduced }) {
  const [text, setText] = useState(roles[0]);

  useEffect(() => {
    if (reduced) return;
    let ri = 0;
    let ci = roles[0].length;
    let deleting = true;
    let timer;

    const tick = () => {
      if (deleting) {
        ci -= 1;
        if (ci <= 0) {
          deleting = false;
          ri = (ri + 1) % roles.length;
        }
      } else {
        ci += 1;
        if (ci >= roles[ri].length) {
          deleting = true;
          setText(roles[ri]);
          timer = setTimeout(tick, 1700);
          return;
        }
      }
      setText(roles[ri].slice(0, Math.max(ci, 0)));
      timer = setTimeout(tick, deleting ? 35 : 70);
    };

    timer = setTimeout(tick, 1700);
    return () => clearTimeout(timer);
  }, [reduced]);

  return (
    <p
      className="mt-[0.6rem] min-h-[1.6rem] font-mono text-base text-electric"
      data-hero="fade"
      aria-live="off"
    >
      › <span>{text}</span>
      <i className="ml-[0.2rem] inline-block h-[1.05rem] w-[0.55rem] animate-blink-fast bg-electric align-[-0.15rem] motion-reduce:animate-none" />
    </p>
  );
}

export default function Hero() {
  const scope = useRef(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const el = scope.current;
    const stopIntro = playHeroIntro(el, reduced);
    const stopParallax = setupPointerParallax(el, reduced);
    return () => {
      stopIntro();
      stopParallax();
    };
  }, [reduced]);

  return (
    <section
      id="home"
      ref={scope}
      className="relative flex min-h-svh scroll-mt-18 items-center overflow-hidden pt-30 pb-32 before:pointer-events-none before:absolute before:top-0 before:-left-56 before:size-[38rem] before:rounded-full before:bg-[radial-gradient(closest-side,rgba(59,130,246,.2),transparent)] before:content-[''] after:pointer-events-none after:absolute after:-right-48 after:-bottom-24 after:size-[40rem] after:rounded-full after:bg-[radial-gradient(closest-side,rgba(139,92,246,.22),transparent)] after:content-[''] max-[900px]:pt-26 max-[900px]:pb-28"
      aria-label="Introduction"
    >
      <div
        className={`${wrap} relative z-2 grid grid-cols-[1.15fr_0.85fr] items-center gap-[clamp(2rem,5vw,5rem)] max-[900px]:grid-cols-1`}
      >
        {/* LEFT */}
        <div>
          <p
            data-hero="eyebrow"
            className={`${mono} mb-[1.6rem] flex items-center gap-[0.9rem] text-electric before:h-px before:w-10 before:bg-electric before:content-['']`}
          >
            Hello, I&apos;m Gopal Mule
          </p>

          <h1
            className="m-0 font-display text-[length:clamp(2.3rem,4.7vw,4.5rem)] leading-[1.04] font-extrabold tracking-[-0.035em]"
            aria-label="Building Digital Experiences That Make An Impact."
          >
            <span data-hero-line className="block whitespace-nowrap max-[420px]:whitespace-normal" aria-hidden="true">
              Building <em className={grad}>Digital</em>
            </span>
            <span data-hero-line className="block whitespace-nowrap max-[420px]:whitespace-normal" aria-hidden="true">
              Experiences That
            </span>
            <span data-hero-line className="block whitespace-nowrap max-[420px]:whitespace-normal" aria-hidden="true">
              Make An <em className={grad}>Impact.</em>
            </span>
          </h1>

          <p data-hero="fade" className={`${mono} mt-[1.6rem] text-muted`}>
            MERN Stack Developer
          </p>
          <RoleText reduced={reduced} />

          <p data-hero="fade" className="mt-[1.4rem] max-w-[34rem] text-[1.05rem] text-muted">
            I build modern web applications using React, Node.js, Express and
            MongoDB, combining clean code with thoughtful user experiences.
          </p>

          <div data-hero="fade" className="mt-[2.2rem] flex flex-wrap gap-[0.9rem]">
            <Button href="#projects">
              Explore My Work <ArrowRight size={16} />
            </Button>
            <Button href="#contact" variant="g">
              Let&apos;s Connect
            </Button>
          </div>

          <div data-hero="fade" className="mt-[1.8rem] flex gap-[0.7rem]">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="grid size-[2.9rem] place-items-center rounded-full bg-white/5 text-muted shadow-[inset_0_0_0_1px_var(--color-line)] transition-colors duration-250 hover:bg-electric/15 hover:text-ink"
            >
              <GitHubIcon />
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="grid size-[2.9rem] place-items-center rounded-full bg-white/5 text-muted shadow-[inset_0_0_0_1px_var(--color-line)] transition-colors duration-250 hover:bg-electric/15 hover:text-ink"
            >
              <LinkedInIcon />
            </a>
          </div>
        </div>

        {/* RIGHT: viewfinder portrait */}
        <figure className="mx-auto w-full max-w-[28rem] rotate-2 justify-self-center transition-transform duration-[600ms] ease-[cubic-bezier(.2,.8,.2,1)] hover:scale-[1.02] hover:rotate-0 max-[900px]:mt-6 max-[900px]:max-w-[22rem]">
          <div data-tilt className="relative">
            <i className={`${corner} -top-[0.7rem] -left-[0.7rem] rounded-tl-[0.7rem] border-r-0 border-b-0 border-electric`} />
            <i className={`${corner} -top-[0.7rem] -right-[0.7rem] rounded-tr-[0.7rem] border-b-0 border-l-0 border-violet`} />
            <i className={`${corner} -bottom-[0.7rem] -left-[0.7rem] rounded-bl-[0.7rem] border-t-0 border-r-0 border-violet`} />
            <i className={`${corner} -right-[0.7rem] -bottom-[0.7rem] rounded-br-[0.7rem] border-t-0 border-l-0 border-electric`} />

            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem] bg-white shadow-[0_0_0_1px_rgba(255,255,255,.1),0_0_70px_-10px_rgba(59,130,246,.55),0_0_120px_-20px_rgba(139,92,246,.6),0_50px_90px_-30px_#000] after:pointer-events-none after:absolute after:inset-0 after:bg-[linear-gradient(90deg,rgba(59,130,246,.22),transparent_38%,transparent_62%,rgba(139,92,246,.24))] after:mix-blend-soft-light after:content-['']">
              <img
                data-hero-image
                className="block size-full object-cover object-[50%_20%]"
                src={site.photo}
                alt={`Portrait of ${site.name}`}
                width="800"
                height="1000"
                fetchPriority="high"
                decoding="async"
              />
              <span
                data-hud
                className={`${hud} top-4 left-[1.1rem] flex items-center gap-[0.4rem] text-bg-2`}
              >
                <i className={rec} />
                REC
              </span>
              <span data-hud className={`${hud} top-4 right-[1.1rem] text-bg-2`}>
                24 FPS
              </span>
              <span
                data-hud
                className={`${hud} bottom-4 left-[1.1rem] text-white ${hudShadow}`}
              >
                Gopal Mule
              </span>
              <span
                data-hud
                className={`${hud} right-[1.1rem] bottom-4 text-white ${hudShadow}`}
              >
                MERN Dev
              </span>
            </div>

            <div
              data-badge
              className="absolute bottom-[2.2rem] -left-[3.2rem] z-5 grid size-[8.4rem] place-items-center rounded-full bg-bg-2/82 shadow-[inset_0_0_0_1px_var(--color-line),0_20px_50px_-15px_#000] backdrop-blur-[10px] max-[900px]:bottom-6 max-[900px]:-left-4 max-[900px]:size-[6.8rem]"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 120 120"
                className="absolute inset-0 size-full animate-badge motion-reduce:animate-none"
              >
                <defs>
                  <path id="badge-circle" d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" />
                </defs>
                <text fontFamily="Space Mono, monospace" fontSize="9.4" letterSpacing="2.6" fill="#94A3B8">
                  <textPath href="#badge-circle">{badgeText}</textPath>
                </text>
              </svg>
              <span className={`font-display text-[1.5rem] font-extrabold ${grad}`}>GM</span>
            </div>
          </div>
        </figure>
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 -bottom-[3vw] z-1 text-center font-display text-[length:clamp(4rem,17vw,16rem)] leading-[0.8] font-extrabold tracking-[-0.04em] whitespace-nowrap text-transparent select-none [-webkit-text-stroke:1px_rgba(148,163,184,.1)]"
        aria-hidden="true"
      >
        GOPAL MULE
      </div>

      <a
        href="#about"
        className={`${mono} absolute bottom-[1.4rem] left-1/2 z-3 flex -translate-x-1/2 flex-col items-center gap-2 text-muted max-[900px]:hidden`}
        aria-label="Scroll to About section"
      >
        Scroll
        <i className="relative block h-[2.1rem] w-[1.3rem] rounded-full shadow-[inset_0_0_0_1px_rgba(255,255,255,.25)] after:absolute after:top-[0.4rem] after:left-1/2 after:-ml-[0.1rem] after:h-[0.4rem] after:w-[0.2rem] after:animate-dot after:rounded-[2px] after:bg-electric after:content-[''] motion-reduce:after:animate-none" />
      </a>
    </section>
  );
}
