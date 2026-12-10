import { useEffect } from "react";

// Moves the cursor spotlight by writing CSS variables (no React re-renders).
export default function useSpotlight(reduced) {
  useEffect(() => {
    if (reduced || !window.matchMedia("(hover: hover)").matches) return;
    const root = document.documentElement;
    let frame = 0;
    let x = 0;
    let y = 0;

    const apply = () => {
      root.style.setProperty("--mx", `${x}px`);
      root.style.setProperty("--my", `${y}px`);
      frame = 0;
    };
    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reduced]);
}
