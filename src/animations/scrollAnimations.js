import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-driven animations for the whole page. All GSAP.
 *
 *  [data-reveal]           fade/slide in once
 *  [data-stagger]          children fade/slide in with stagger
 *  [data-parallax="0.2"]   slow vertical drift tied to scroll
 *
 * Framer Motion handles hover/tap on inner elements, so GSAP only ever
 * animates wrappers, never the same element Framer controls.
 * Returns a cleanup function that kills every ScrollTrigger it created.
 */
export function initScrollAnimations(root, reduced) {
  if (reduced) return () => {};

  const ctx = gsap.context(() => {
    gsap.utils.toArray("[data-reveal]").forEach((el) => {
      gsap.from(el, {
        y: 40,
        autoAlpha: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 87%", once: true },
      });
    });

    gsap.utils.toArray("[data-stagger]").forEach((group) => {
      gsap.from(group.children, {
        y: 36,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: group, start: "top 87%", once: true },
      });
    });

    gsap.utils.toArray("[data-parallax]").forEach((el) => {
      const speed = parseFloat(el.dataset.parallax) || 0.2;
      gsap.to(el, {
        y: () => -speed * 220,
        ease: "none",
        scrollTrigger: {
          trigger: el.closest("section") || el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    });
  }, root);

  const refresh = () => ScrollTrigger.refresh();
  window.addEventListener("load", refresh);

  return () => {
    window.removeEventListener("load", refresh);
    ctx.revert();
  };
}
