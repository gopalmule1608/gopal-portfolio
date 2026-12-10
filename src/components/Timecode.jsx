import { useEffect, useState } from "react";
import { rec } from "../lib/ui";

const pad = (n) => String(n).padStart(2, "0");

// Decorative running timecode. Isolated so its updates never re-render the navbar.
export default function Timecode({ reduced }) {
  const [tc, setTc] = useState("00:00:00:00");

  useEffect(() => {
    if (reduced) return;
    const t0 = performance.now();
    const id = setInterval(() => {
      const frames = Math.floor((performance.now() - t0) / 41.67);
      const s = Math.floor(frames / 24);
      setTc(
        `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(frames % 24)}`,
      );
    }, 80);
    return () => clearInterval(id);
  }, [reduced]);

  return (
    <div
      className="flex items-center gap-2 font-mono text-[0.72rem] tracking-[0.1em] text-muted max-[900px]:hidden"
      aria-hidden="true"
    >
      <i className={rec} />
      <span>{tc}</span>
    </div>
  );
}
