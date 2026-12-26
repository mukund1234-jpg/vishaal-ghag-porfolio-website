import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import Hero from "./components/Hero.jsx";
import Story from "./components/Story.jsx";
import Ventures from "./components/Ventures.jsx";
import Closing from "./components/Closing.jsx";

gsap.registerPlugin(ScrollTrigger);
const links = [
  ["About", "about"],
  ["Journey", "journey"],
  ["VIREXAC", "virexac"],
  ["Impact", "impact"],
  ["Contact", "contact"],
];

export default function App() {
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({ anchors: true });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.fromTo(
        ".timeline-fill",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".timeline",
            start: "top 70%",
            end: "bottom 70%",
            scrub: true,
          },
        },
      );
      gsap.utils.toArray(".blob").forEach((el, i) =>
        gsap.to(el, {
          y: i % 2 ? 18 : -22,
          duration: 3 + (i % 3),
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        }),
      );
      return () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <nav className="clay !rounded-full fixed z-50 top-3 left-1/2 -translate-x-1/2 flex items-center gap-4 sm:gap-7 px-5 py-2.5 text-sm font-semibold whitespace-nowrap">
        {links.map(([l, id]) => (
          <a
            key={id}
            href={`#${id}`}
            className={
              id === "virexac"
                ? "rounded-full bg-amber-100 text-amber-900 px-3 py-1.5 shadow-sm hover:bg-amber-200 transition-all duration-300"
                : "hover:text-purple transition-colors duration-300"
            }
          >
            {l}
          </a>
        ))}
      </nav>
      <main>
        <Hero />
        <Story />
        <Ventures />
        <Closing />
      </main>
    </MotionConfig>
  );
}
