import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import AnimatedImageBackground from "./AnimatedImageBackground";

const roles = [
  "Backend Developer",
  "Fullstack Engineer",
  "Problem Solver",
  "Software Engineer Intern",
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        ".name-reveal",
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1.2, delay: 0.1 },
      );
      tl.fromTo(
        ".blur-in",
        { opacity: 0, filter: "blur(10px)", y: 20 },
        { opacity: 1, filter: "blur(0px)", y: 0, duration: 1, stagger: 0.1 },
        "-=0.9",
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <AnimatedImageBackground imageUrl="/boss-bg.jpeg" aspectRatio="auto" />
      </div>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[4px] z-0 pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-56 bg-gradient-to-t from-bg/95 to-transparent z-0 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <p className="blur-in text-xs uppercase tracking-[0.3em] mb-8 text-gray-200 font-medium drop-shadow-md">
          SOFTWARE ENGINEER INTERN
        </p>

        <h1 className="name-reveal text-5xl md:text-7xl lg:text-8xl font-display italic leading-[0.9] tracking-tight text-white mb-6 drop-shadow-[0_4px_10px_rgba(0,0,0,1)]">
          Tran Thien Phu
        </h1>

        <p className="blur-in text-base md:text-lg text-gray-200 mb-4 drop-shadow-md">
          A{" "}
          <span
            key={roleIndex}
            className="font-display italic text-white font-medium animate-role-fade-in inline-block drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
          >
            {roles[roleIndex]}
          </span>{" "}
          based in Da Nang, Vietnam.
        </p>

        <p className="blur-in text-sm md:text-base text-gray-300 max-w-lg mx-auto mb-12 drop-shadow-md">
          Final-year Software Engineering student at Duy Tan University with a
          strong foundation in Backend Development, OOP, server-side logic, and
          API design.
        </p>

        <div className="blur-in inline-flex flex-wrap justify-center gap-4">
          <button
            className="group relative rounded-full text-sm px-7 py-3.5 font-medium transition-all duration-300 hover:scale-105 bg-text-primary text-bg hover:bg-bg hover:text-text-primary"
            onClick={() =>
              document
                .getElementById("selected-works")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            <span className="absolute inset-0 rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="absolute inset-[2px] rounded-full bg-bg opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="relative">See Projects</span>
          </button>

          <button
            className="group relative rounded-full text-sm px-7 py-3.5 font-medium transition-all duration-300 hover:scale-105 border-2 border-stroke bg-bg text-text-primary hover:border-transparent"
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            <span className="absolute inset-0 rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="absolute inset-[2px] rounded-full bg-bg opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="relative">Get in touch</span>
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10">
        <span className="text-xs text-muted uppercase tracking-[0.2em]">
          Scroll
        </span>
        <div className="relative w-px h-10 overflow-hidden bg-stroke">
          <div className="absolute inset-x-0 h-3 accent-gradient animate-scroll-down" />
        </div>
      </div>
    </section>
  );
}
