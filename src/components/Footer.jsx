import { navItems, site } from "../data/site";
import { mono, wrap } from "../lib/ui";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-2 pt-12 pb-[2.4rem] shadow-[inset_0_1px_0_var(--color-line)]">
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="font-display text-[1.4rem] font-extrabold">{site.name}</p>
            <p className={`${mono} mt-[0.3rem] text-muted`}>
              {site.title}
            </p>
          </div>
          <nav
            aria-label="Footer"
            className="flex flex-wrap gap-x-6 gap-y-[0.4rem] text-[0.9rem] text-muted [&>a]:hover:text-ink"
          >
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
            <a href={site.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </nav>
        </div>
        <p className={`${mono} mt-[2.2rem] text-muted`}>
          &copy; {year} {site.name} · The End
        </p>
      </div>
    </footer>
  );
}
