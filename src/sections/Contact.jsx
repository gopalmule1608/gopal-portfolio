import SectionHeading from "../components/SectionHeading";
import { site } from "../data/site";
import { alt, scene, wrap } from "../lib/ui";

const row =
  "flex items-center justify-between gap-4 border-t border-line py-6 font-display text-[length:clamp(1.8rem,5.5vw,4.4rem)] leading-none font-extrabold tracking-[-0.035em] transition-[padding,background-color] duration-350";

const label =
  "mb-[0.7rem] block font-mono text-[0.72rem] font-normal tracking-[0.18em] text-muted uppercase";

const Arrow = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    aria-hidden="true"
    className="size-[clamp(2rem,4.5vw,3.6rem)] flex-none text-electric transition-transform duration-350 group-hover:translate-x-[0.4rem] group-hover:-translate-y-[0.4rem]"
  >
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

function ContactLink({ label: name, value, href }) {
  return (
    <li>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`group ${row} hover:bg-[linear-gradient(90deg,rgba(96,165,250,.1),transparent)] hover:pl-[1.2rem]`}
      >
        <span>
          <span className={label}>{name}</span>
          {value}
        </span>
        <Arrow />
      </a>
    </li>
  );
}

export default function Contact() {
  return (
    <section
      id="contact"
      className={`${scene} ${alt}`}
      aria-labelledby="t-contact"
    >
      <div className={wrap}>
        <SectionHeading label="Contact" id="t-contact" maxWidth="max-w-[14ch]">
          Let&apos;s Build Something Together
        </SectionHeading>

        <p
          data-reveal
          className="-mt-8 mb-12 max-w-[34rem] text-[1.15rem] text-muted"
        >
          Have an opportunity, an idea or a project in mind? Let&apos;s connect
          and create something meaningful.
        </p>

        <ul data-reveal className="border-b border-line">
          <ContactLink label="GitHub" value="gopalmule1608" href={site.github} />
          <ContactLink label="LinkedIn" value="Gopal Mule" href={site.linkedin} />
          {/* Email stays a placeholder until a real address is set in data/site.js */}
          <li>
            {site.email ? (
              <a
                href={`mailto:${site.email}`}
                className={`group ${row} hover:bg-[linear-gradient(90deg,rgba(96,165,250,.1),transparent)] hover:pl-[1.2rem]`}
              >
                <span>
                  <span className={label}>Email</span>
                  {site.email}
                </span>
                <Arrow />
              </a>
            ) : (
              <div
                className={`${row} cursor-not-allowed opacity-40`}
                aria-disabled="true"
              >
                <span>
                  <span className={label}>Email</span>
                  Coming soon
                </span>
              </div>
            )}
          </li>
        </ul>
      </div>
    </section>
  );
}
