import gsap from "gsap";

/**
 * Hero entrance. All GSAP: eyebrow, headline lines, supporting copy,
 * viewfinder portrait reveal, badge pop and HUD labels.
 * Returns a cleanup function.
 */
export function playHeroIntro(scope, reduced) {
  if (reduced) return () => {};

  const ctx = gsap.context(() => {
    gsap
      .timeline({ defaults: { ease: "power3.out" } })
      .from("[data-hero='eyebrow']", { x: -24, autoAlpha: 0, duration: 0.6 })
      .from(
        "[data-hero-line]",
        { yPercent: 60, autoAlpha: 0, duration: 0.9, stagger: 0.12 },
        "-=0.3",
      )
      .from(
        "[data-hero='fade']",
        { y: 24, autoAlpha: 0, duration: 0.7, stagger: 0.1 },
        "-=0.5",
      )
      .fromTo(
        "[data-hero-image]",
        { clipPath: "inset(100% 0% 0% 0%)", scale: 1.12 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          scale: 1,
          duration: 1.3,
          ease: "power4.inOut",
        },
        0.2,
      )
      .from(
        "[data-badge]",
        {
          scale: 0,
          autoAlpha: 0,
          rotate: -90,
          duration: 0.8,
          ease: "back.out(1.7)",
        },
        "-=0.5",
      )
      .from("[data-hud]", { autoAlpha: 0, duration: 0.5, stagger: 0.08 }, "-=0.4");
  }, scope);

  return () => ctx.revert();
}

/**
 * Subtle pointer-driven tilt on the portrait (inner wrapper only, so it
 * never fights the CSS transform on the outer frame). Skipped on touch.
 */
export function setupPointerParallax(scope, reduced) {
  if (reduced || !window.matchMedia("(hover: hover)").matches) {
    return () => {};
  }
  const layer = scope.querySelector("[data-tilt]");
  if (!layer) return () => {};

  let ctx;
  const onMove = (e) => {
    const r = scope.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ctx.xTo(px * 16);
    ctx.yTo(py * 12);
    ctx.ryTo(px * 6);
    ctx.rxTo(-py * 6);
  };
  const onLeave = () => {
    ctx.xTo(0);
    ctx.yTo(0);
    ctx.rxTo(0);
    ctx.ryTo(0);
  };

  const gctx = gsap.context(() => {
    gsap.set(layer, { transformPerspective: 900 });
    const opts = { duration: 0.7, ease: "power3" };
    ctx = {
      xTo: gsap.quickTo(layer, "x", opts),
      yTo: gsap.quickTo(layer, "y", opts),
      rxTo: gsap.quickTo(layer, "rotationX", opts),
      ryTo: gsap.quickTo(layer, "rotationY", opts),
    };
  }, scope);

  scope.addEventListener("pointermove", onMove);
  scope.addEventListener("pointerleave", onLeave);

  return () => {
    scope.removeEventListener("pointermove", onMove);
    scope.removeEventListener("pointerleave", onLeave);
    gctx.revert();
  };
}
