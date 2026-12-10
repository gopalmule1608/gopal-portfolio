import { motion } from "framer-motion";
import { Award } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { certificates } from "../data/site";
import { mono, scene, wrap } from "../lib/ui";

export default function Certificates() {
  return (
    <section id="certificates" className={scene} aria-labelledby="t-certs">
      <div className={wrap}>
        <SectionHeading label="Achievements" id="t-certs">
          Certifications &amp; Achievements
        </SectionHeading>

        <ul
          data-stagger
          className="grid grid-cols-3 gap-[1.4rem] max-[900px]:grid-cols-1"
        >
          {certificates.map((cert) => (
            <li key={cert.id}>
              <motion.div
                className="relative overflow-hidden rounded-[1.2rem] bg-card shadow-[inset_0_0_0_1px_var(--color-line)] transition-shadow duration-400 hover:shadow-[inset_0_0_0_1px_rgba(139,92,246,.45),0_30px_60px_-30px_rgba(139,92,246,.5)]"
                whileHover={{ y: -8, rotate: -0.6 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
              >
                <div className="relative grid aspect-[16/10] place-items-center bg-[linear-gradient(135deg,rgba(139,92,246,.14),rgba(59,130,246,.1))] text-center text-muted">
                  {cert.image ? (
                    <img
                      className="absolute inset-0 size-full object-cover"
                      src={cert.image}
                      alt={cert.title}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div>
                      <Award
                        aria-hidden="true"
                        className="mx-auto mb-[0.6rem] block size-[2.4rem] opacity-50"
                      />
                      <span className={mono}>Image coming soon</span>
                    </div>
                  )}
                </div>
                <div className="relative h-0 border-t-2 border-dashed border-muted/25 before:absolute before:-top-[0.8rem] before:-left-[0.75rem] before:size-6 before:rounded-full before:bg-bg before:content-[''] after:absolute after:-top-[0.8rem] after:-right-[0.75rem] after:size-6 after:rounded-full after:bg-bg after:content-['']" />
                <div className="px-6 pt-[1.2rem] pb-6">
                  <h3 className="m-0 font-display text-[1.15rem] font-bold">
                    {cert.title}
                  </h3>
                  <p className="m-0 text-[0.9rem] text-muted">{cert.issuer}</p>
                </div>
              </motion.div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
