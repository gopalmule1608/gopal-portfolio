import { useLayoutEffect, useRef } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Marquee from "./components/Marquee";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Education from "./sections/Education";
import Certificates from "./sections/Certificates";
import Contact from "./sections/Contact";
import { initScrollAnimations } from "./animations/scrollAnimations";
import useReducedMotion from "./hooks/useReducedMotion";
import useSpotlight from "./hooks/useSpotlight";

export default function App() {
  const root = useRef(null);
  const reduced = useReducedMotion();

  useSpotlight(reduced);

  useLayoutEffect(() => {
    return initScrollAnimations(root.current, reduced);
  }, [reduced]);

  return (
    <div ref={root}>
      <div
        className="pointer-events-none fixed inset-0 z-90 bg-(image:--image-grain) opacity-[0.07] mix-blend-overlay"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed inset-0 z-1 bg-[radial-gradient(560px_circle_at_var(--mx,50vw)_var(--my,30vh),rgba(96,165,250,.13),rgba(139,92,246,.07)_45%,transparent_70%)]"
        aria-hidden="true"
      />
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:rounded-lg focus:bg-card focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Navbar reduced={reduced} />
      <main className="relative z-2">
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
