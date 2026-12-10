import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navItems, navAlias, sectionIds, site } from "../data/site";
import useActiveSection from "../hooks/useActiveSection";
import Timecode from "./Timecode";
import { wrap } from "../lib/ui";

export default function Navbar({ reduced }) {
  const [open, setOpen] = useState(false);
  const raw = useActiveSection(sectionIds);
  const active = navAlias[raw] ?? raw;

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-80 py-[0.9rem]">
        <div className={`${wrap} flex items-center justify-between gap-4`}>
          <a
            href="#home"
            className="flex items-center gap-[0.7rem] font-display font-bold"
            aria-label={`${site.name} - back to top`}
            onClick={() => setOpen(false)}
          >
            <b className="grid size-[2.4rem] place-items-center rounded-[0.8rem] bg-linear-135 from-brand to-violet text-[0.85rem] font-bold">
              GM
            </b>
            <span>{site.name}</span>
          </a>

          <nav
            className="flex gap-[0.15rem] rounded-full bg-card/60 p-[0.3rem] shadow-[inset_0_0_0_1px_var(--color-line)] backdrop-blur-[14px] max-[900px]:hidden"
            aria-label="Primary"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative isolate rounded-full px-4 py-[0.45rem] text-[0.84rem] transition-colors duration-250 hover:text-ink ${
                  active === item.id ? "text-ink" : "text-muted"
                }`}
                aria-current={active === item.id ? "page" : undefined}
              >
                {active === item.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-electric/14 shadow-[inset_0_0_0_1px_rgba(96,165,250,.3)]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {item.label}
              </a>
            ))}
          </nav>

          <Timecode reduced={reduced} />

          <button
            type="button"
            className="hidden size-[2.9rem] cursor-pointer place-items-center rounded-[0.9rem] border-0 bg-card/70 text-ink shadow-[inset_0_0_0_1px_var(--color-line)] max-[900px]:grid"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="drawer"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="drawer"
            className="fixed inset-x-4 top-[4.6rem] z-79 hidden rounded-[1.4rem] bg-bg-2/92 p-[0.6rem] shadow-[inset_0_0_0_1px_var(--color-line),0_30px_60px_-20px_#000] backdrop-blur-[18px] max-[900px]:block"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            {navItems.map((item, i) => (
              <motion.a
                key={item.id}
                href={`#${item.id}`}
                className={`block rounded-[0.9rem] px-4 py-[0.9rem] ${
                  active === item.id ? "bg-electric/12 text-ink" : "text-muted"
                }`}
                onClick={() => setOpen(false)}
                initial={{ x: -14, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.04 * i }}
              >
                {item.label}
              </motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
